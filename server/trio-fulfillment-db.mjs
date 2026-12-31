import { randomUUID } from 'node:crypto';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const intent=/^pi_[a-zA-Z0-9_]+$/;
const allowed=['offer','accept','decline','checkout','paid','payment_exception','start','complete','qa_pass','payout_ready','cancel'];
// This adapter is for a trusted server/worker only. Never expose the service credential.
export function stagedFulfillmentDb({url,key,fetcher=fetch}) {
 const base=new URL(url);if(base.protocol!=='https:'||base.username||base.password||base.pathname!=='/'||base.search||base.hash||!key)throw Error('Supabase service configuration required');
 async function request(path,body) {
  const r=await fetcher(base.origin+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000)});
  if(!r.ok) throw Error('Fulfillment storage rejected request: '+r.status);
  return r.json();
 }
 async function getJob(id){if(!uuid.test(id))throw Error('Invalid job');const rows=await request('trio_fulfillment_jobs?id=eq.'+id+'&is_test=eq.true&limit=1');return rows[0]??null;}
 async function findByIntent(id){if(!intent.test(id))throw Error('Invalid intent');const rows=await request('trio_fulfillment_jobs?payment_intent=eq.'+encodeURIComponent(id)+'&is_test=eq.true&limit=1');return rows[0]??null;}
 async function act(id,event,action,payload){if(!uuid.test(id)||!allowed.includes(action)||typeof event!=='string'||event.length<8||event.length>200)throw Error('Invalid fulfillment action');const existing=await getJob(id);if(!existing?.is_test)throw Error('Sandbox job required');return request('rpc/trio_fulfillment_action',{p_job:id,p_event:event,p_action:action,p_payload:payload});}
 async function pending(){return request('trio_fulfillment_jobs?is_test=eq.true&or=(state.eq.coverage_pending,and(state.eq.offered,offer_until.lte.'+encodeURIComponent(new Date().toISOString())+'))&select=id&order=start_at.asc&limit=100');}
 return {getJob,findByIntent,act,pending};
}
// Idempotent job allocation occurs inside the SQL transaction; this worker cannot send messages.
export async function allocateSandboxCoverage(db) {
 const pending=await db.pending(), results=[];
 for(const job of pending){
  try {const r=await db.act(job.id,'dispatch-'+randomUUID(),'offer',{});results.push({id:job.id,state:r.state,provider_id:r.provider_id??null});}
  catch {results.push({id:job.id,state:'retry_required'});}
 }
 return results;
}
