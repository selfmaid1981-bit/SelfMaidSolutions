import { createHash,timingSafeEqual } from 'node:crypto';
import { sandboxStripe } from './trio-stripe-sandbox.mjs';
import { stagedFulfillmentDb } from './trio-fulfillment-db.mjs';
const origins={self_maid:'https://selfmaidllc.com',leading_edge:'https://getleadingedge.net',playhard:'https://playhardadvertising.com'};
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const hash=x=>createHash('sha256').update(x).digest();
export function checkoutHandler(brand,{env=process.env,dbFactory=stagedFulfillmentDb,stripeFactory=sandboxStripe}={}){
 if(!Object.hasOwn(origins,brand))throw Error('Unknown brand');
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'POST required'});
  const auth=req.headers.authorization, expected=env.TRIO_SANDBOX_OPERATOR_KEY;
  if(!expected||typeof auth!=='string'||!auth.startsWith('Bearer ')||!timingSafeEqual(hash(auth.slice(7)),hash(expected)))return res.status(401).json({error:'Sandbox operator authentication required'});
  if(env.TRIO_SANDBOX_ENABLED!=='true')return res.status(503).json({error:'Sandbox checkout not enabled'});
  let body;try{body=typeof req.body==='string'?JSON.parse(req.body):req.body;}catch{return res.status(400).json({error:'Invalid JSON'});}
  if(!body||typeof body!=='object'||Object.keys(body).some(k=>k!=='jobId')||!uuid.test(body.jobId||''))return res.status(400).json({error:'Only a valid job reference may be supplied'});
  try{
   const db=dbFactory({url:env.TRIO_SUPABASE_URL,key:env.TRIO_SUPABASE_SERVICE_KEY});
   const job=await db.getJob(body.jobId);
   if(!job||job.brand!==brand||job.is_test!==true)return res.status(404).json({error:'Sandbox job not found for this brand'});
   if(!job.provider_id||!['covered','checkout_pending'].includes(job.state))return res.status(409).json({error:'Accepted provider coverage required'});
   const stripe=stripeFactory({secret:env.TRIO_STRIPE_TEST_KEY,webhookSecret:env.TRIO_STRIPE_WEBHOOK_SECRET,accountId:env.TRIO_STRIPE_ACCOUNT_ID,origin:origins[brand],db});
   const url=await stripe.checkout(job.id);
   if(new URL(url).origin!=='https://checkout.stripe.com')throw Error('Unexpected checkout origin');
   return res.status(200).json({url,brand,jobId:job.id,testMode:true});
  }catch{return res.status(503).json({error:'Sandbox checkout unavailable; no payment confirmation emitted'});}
 };
}
