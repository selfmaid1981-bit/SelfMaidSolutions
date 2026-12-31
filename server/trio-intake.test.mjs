import test from 'node:test';
import assert from 'node:assert/strict';
import { intake } from './trio-intake.mjs';
function response(){return {code:0,data:null,setHeader(){},status(n){this.code=n;return this},json(v){this.data=v;return this}}}
test('actual intake handler isolates test requests, requires consent and never forwards price',async()=>{
  const savedFetch=globalThis.fetch;const keys=['TRIO_HUB_URL','TRIO_HUB_KEY','RESEND_API_KEY'];const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  const calls=[];
  try {
    process.env.TRIO_HUB_URL='https://trio.example.invalid/ingestion';process.env.TRIO_HUB_KEY='mock-key';process.env.RESEND_API_KEY='mock-key';
    globalThis.fetch=async (url,opts)=>{calls.push({url:String(url),body:JSON.parse(opts.body)});return {ok:true,json:async()=>({lead:{id:'sample-ref',is_test:true}})}};
    let res=response();await intake({method:'POST',body:{name:'Sample',email:'example@example.invalid',serviceType:'Deep'}},res,'quote');assert.equal(res.code,400);assert.equal(calls.length,0);
    res=response();await intake({method:'POST',body:{name:'Sample',email:'example@example.invalid',serviceType:'Deep',contactAllowed:true,estimatedPrice:1000}},res,'quote');
    assert.equal(res.code,201);assert.equal(res.data.quoteId,'sample-ref');assert.equal(calls.length,1);assert.equal(calls[0].body.isTest,true);assert.equal(calls[0].body.consent.contactAllowed,false);assert.equal('estimatedPrice' in calls[0].body.details,false);
  } finally {globalThis.fetch=savedFetch;for(const k of keys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}}
});
