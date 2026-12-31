import { useState } from 'react';
import { useLocation } from 'wouter';
import { Calculator, Ruler } from 'lucide-react';
import { sqFtServiceTypes } from '@/lib/services';
export function HomepageQuoteCalculator(){
 const [,navigate]=useLocation();
 const [service,setService]=useState('residential');
 const [size,setSize]=useState('');
 const valid=/^[1-9]\d*$/.test(size)&&Number.isSafeInteger(Number(size))&&Number(size)<=100000;
 return <section className="sm-estimate sm-estimate-home" id="instant-quote" aria-labelledby="instant-quote-heading"><div className="sm-estimate-shell sm-estimate-home-layout">
 <div className="sm-estimate-intro"><h2 id="instant-quote-heading">A cleaner home starts here.</h2><p>Your cleaning estimate reflects actual cleanable space, condition and scope — not a guess based on room count.</p></div>
 <div className="sm-estimate-card"><div className="sm-estimate-card-head"><span className="sm-estimate-icon"><Calculator className="h-5 w-5" aria-hidden="true"/></span><h3>Request a personalized estimate</h3></div><div className="sm-estimate-card-body">
 <form className="space-y-5" onSubmit={e=>{e.preventDefault();if(valid)navigate('/quote?'+new URLSearchParams({service,sqft:size}).toString());}}>
 <label className="block sm-estimate-label" htmlFor="home-quote-service">Service</label><select className="sm-estimate-field sm-estimate-select" id="home-quote-service" value={service} onChange={e=>setService(e.target.value)}>{sqFtServiceTypes.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}</select>
 <label className="sm-estimate-label flex items-center gap-2" htmlFor="home-quote-sqft"><Ruler className="w-4 h-4"/> Actual cleanable square footage *</label><input className="sm-estimate-field" id="home-quote-sqft" data-testid="home-quote-sqft" type="number" min="1" max="100000" step="1" required placeholder="e.g. 2500" value={size} onChange={e=>setSize(e.target.value)}/>
 <p className="text-sm text-muted-foreground">Next, tell us about the rooms and current condition. Photos or video are required before a price is confirmed.</p><button disabled={!valid} className="sm-estimate-primary w-full" type="submit" data-testid="home-quote-continue">Continue to estimate request</button></form>
 </div></div></div></section>;
}
