export async function receive(req,res,kind) {
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST") return res.status(405).end();
  const url=process.env.SELFMAID_INTAKE_URL,key=process.env.SELFMAID_INTAKE_KEY;
  try {
    if(!key || new URL(url).protocol!=="https:") throw Error();
    const {requestId,...raw}=typeof req.body==="string"?JSON.parse(req.body):req.body;
    const allowed=kind==="cleaner_application"
      ? ["name","email","phone","city","experience","contactAllowed"]
      : ["name","email","phone","serviceType","propertySize","customSqFt","frequency","addOns","estimatedPrice","contactAllowed"];
    const fields=Object.fromEntries(allowed.filter(k=>Object.hasOwn(raw,k)).map(k=>[k,raw[k]]));
    if(!requestId || !fields.name || !fields.email || JSON.stringify(fields).length>12000)
      return res.status(400).json({error:"Check your name, email and form details."});
    const response=await fetch(url,{method:"POST",redirect:"error",signal:AbortSignal.timeout(12000),
      headers:{"Content-Type":"application/json","x-intake-key":key},body:JSON.stringify({requestId,kind,fields})});
    if(response.status!==201) throw Error();
    const receipt=await response.json();
    if(receipt.kind!==kind || receipt.requestId!==requestId || !Number.isSafeInteger(receipt.id) || receipt.id<=0) throw Error();
    return res.status(201).json({success:true,leadId:String(receipt.id),...(kind==="cleaning_quote"?{quoteId:String(receipt.id)}:{})});
  } catch {
    return res.status(503).json({error:"We couldn’t confirm your submission. Message Self-Maid on Nextdoor before submitting again."});
  }
}
