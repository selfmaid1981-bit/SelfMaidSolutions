import {useState} from "react";
import {withRequestId} from "@/lib/submission";

export default function CleanerApplication(){
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  return <main className="max-w-xl mx-auto px-6 py-12">
    <a href="/">Self-Maid LLC</a>
    <h1 className="text-3xl font-semibold my-5">Apply to clean with Self-Maid</h1>
    <p>Tell us where you work and what you clean. This is an application, not a booking or a guarantee of work.</p>
    <form className="grid gap-4 my-6" onSubmit={async e=>{
      e.preventDefault();
      if(busy)return;
      setBusy(true);
      try {
        const data=Object.fromEntries(new FormData(e.currentTarget));
        const body=await withRequestId("application",{...data,contactAllowed:true});
        const r=await fetch("/api/cleaner-applications",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
        if(r.status!==201) throw Error();
        const result=await r.json();
        if(!result.leadId) throw Error();
        setStatus("Application received. Reference #"+result.leadId);
      } catch { setBusy(false);setStatus("We couldn’t confirm your application. Message Self-Maid on Nextdoor before trying again."); }
    }}>
      {[["name","Full name","text"],["email","Email","email"],["phone","Phone","tel"],["city","City or service area","text"],["experience","Cleaning experience","text"]].map(([name,label,type])=>
        <label key={name}>{label}<input className="block w-full border rounded p-3" type={type} name={name} required maxLength={250}/></label>)}
      <label><input type="checkbox" required/> Self-Maid may contact me about this application.</label>
      <button disabled={busy} className="bg-slate-900 text-white rounded p-3">Submit application</button>
      <p role="status">{status}</p>
    </form>
    <p>Need help? Message Self-Maid on Nextdoor.</p>
  </main>;
}
