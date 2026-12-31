import { createHmac, timingSafeEqual } from 'node:crypto';
const fail = (s) => { throw new Error(s); };
const safeId = (s, re) => typeof s === 'string' && re.test(s);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Server-only adapter for the staged database RPC. No production or transfer calls.
export function sandboxStripe({secret, webhookSecret, accountId, origin, db, fetcher=fetch, now=Date.now}) {
 if (!/^sk_test_|^rk_test_/.test(secret||'') || !/^whsec_/.test(webhookSecret||'') || !/^acct_[A-Za-z0-9]+$/.test(accountId||'')) fail('Sandbox Stripe credentials required');
 const base = new URL(origin);
 if(base.protocol!=='https:' || base.username || base.password || base.pathname!=='/' || base.search || base.hash) fail('Trusted HTTPS origin required');
 async function stripe(path, method='GET', params, idem) {
   const r=await fetcher('https://api.stripe.com/v1/'+path,{method,headers:{Authorization:'Bearer '+secret,...(params?{'Content-Type':'application/x-www-form-urlencoded'}:{}),...(idem?{'Idempotency-Key':idem}:{})},...(params?{body:params.toString()}:{}),signal:AbortSignal.timeout(10000)});
   const data=await r.json();
   if(!r.ok)fail('Stripe request failed '+r.status);
   return data;
 }
 async function verifyAccount(){const a=await stripe('account');if(a.id!==accountId)fail('Unexpected Stripe account');return true;}
 async function checkout(jobId) {
   if(!safeId(jobId,uuid))fail('Invalid job');
   const j=await db.getJob(jobId);
   if(!j||!j.is_test||!['covered','checkout_pending'].includes(j.state)||!j.provider_id||!Number.isSafeInteger(j.amount_minor)||j.amount_minor<=0||j.currency!=='usd')fail('Accepted sandbox coverage required');
   await verifyAccount();
   if(j.checkout_id){
     const old=await stripe('checkout/sessions/'+encodeURIComponent(j.checkout_id));
     if(old.livemode!==false || old.client_reference_id!==j.id||old.amount_total!==j.amount_minor||old.currency!==j.currency||old.status!=='open'||!old.url)fail('Existing session not available for checkout');
     return old.url;
   }
   const params=new URLSearchParams({
     mode:'payment','payment_method_types[0]':'card',client_reference_id:j.id,
     'line_items[0][quantity]':'1','line_items[0][price_data][currency]':j.currency,
     'line_items[0][price_data][unit_amount]':String(j.amount_minor),
     'line_items[0][price_data][product_data][name]':'Trinity approved service (sandbox)',
     'metadata[job_id]':j.id,'metadata[brand]':j.brand,
     'payment_intent_data[metadata][job_id]':j.id,
     success_url:base.origin+'/?stripe_result=returned',cancel_url:base.origin+'/?stripe_result=cancelled'
   });
   const s=await stripe('checkout/sessions','POST',params,'trinity-checkout-'+j.id);
   if(s.livemode!==false||!safeId(s.id,/^cs_test_[A-Za-z0-9_]+$/)||s.client_reference_id!==j.id||s.amount_total!==j.amount_minor||s.currency!==j.currency||!s.url)fail('Unexpected sandbox session');
   await db.act(j.id,'stripe-checkout-'+s.id,'checkout',{checkout_id:s.id});
   return s.url;
 }
 async function webhook(raw, signature) {
   if(!Buffer.isBuffer(raw)||raw.length>262144||typeof signature!=='string')fail('Invalid webhook');
   const parts=signature.split(',').map(s=>s.trim()),t=parts.find(s=>s.startsWith('t='))?.slice(2);
   if(!/^\d+$/.test(t||'')||Math.abs(now()/1000-Number(t))>300)fail('Stale signature');
   const digest=createHmac('sha256',webhookSecret).update(t+'.').update(raw).digest();
   if(!parts.some(s=>/^v1=[0-9a-f]{64}$/i.test(s)&&timingSafeEqual(digest,Buffer.from(s.slice(3),'hex'))))fail('Invalid signature');
   const e=JSON.parse(raw),s=e.data?.object;
   if(e.livemode!==false||!safeId(e.id,/^evt_[A-Za-z0-9_]+$/))fail('Unexpected Stripe event mode');
   if(e.account && e.account!==accountId)fail('Unexpected Stripe event account');
   if(e.type==='checkout.session.completed'){
      if(s?.payment_status!=='paid')return 'ignored';
      const id=s.client_reference_id;
      if(!safeId(id,uuid)||s.metadata?.job_id!==id||!safeId(s.id,/^cs_test_[A-Za-z0-9_]+$/)||!safeId(s.payment_intent,/^pi_[A-Za-z0-9_]+$/))fail('Invalid checkout reference');
      const j=await db.getJob(id);
      if(!j||!j.is_test||j.brand!==s.metadata.brand||s.id!==j.checkout_id||s.amount_total!==j.amount_minor||s.currency!==j.currency)fail('Payment does not match approved job');
      await db.act(id,e.id,'paid',{checkout_id:s.id,payment_intent:s.payment_intent,amount_minor:s.amount_total,currency:s.currency});
      return 'recorded';
   }
   if(['charge.refunded','charge.dispute.created','payment_intent.payment_failed'].includes(e.type)){
      const intent=e.type==='payment_intent.payment_failed'?s?.id:s?.payment_intent;
      if(!safeId(intent,/^pi_[A-Za-z0-9_]+$/))return 'ignored';
      const j=await db.findByIntent(intent);
      if(!j||!j.is_test)return 'manual_reconciliation';
      await db.act(j.id,e.id,'payment_exception',{payment_intent:intent,type:e.type});
      return 'held';
   }
   return 'ignored';
 }
 return {verifyAccount,checkout,webhook};
}
