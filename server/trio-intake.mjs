import { randomUUID } from 'node:crypto';
import { normalizeIntake } from './serverless-intake-policy.mjs';
const MAX_BODY = 12000;
const fields = ['projectType','company','budget','message','serviceType','propertySize','customSqFt','frequency','addOns','zipCode','city','state','address','requestedDate','preferredTime','specialRequests','answers','recommendedTier','bedrooms','bathrooms','condition','scopeNotes','evidenceReady'];
async function notifyOwner({ id, kind, name, email, phone, details, isTest }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Self-Maid intake email is unconfigured', { id, kind });
    return;
  }

  const testLabel = isTest ? "[TEST] " : "";
  const label = kind === 'quote' ? 'Quote' : 'Booking';
  const fields = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Service', details.serviceType],
    ['Requested date', details.requestedDate],
    ['Preferred time', details.preferredTime],
    ['City', details.city],
    ['Cleanable square footage', details.customSqFt],
    ['Condition', details.condition],
    ['Room count', [details.bedrooms,details.bathrooms].filter(Boolean).join(' / ')],
    ['Scope notes', details.scopeNotes],
    ['Pricing', 'Pending verified scope, size and condition; no payment due'],
  ];
  const text = [
    `${testLabel}Self-Maid received a new ${label.toLowerCase()} request (Trinity #${id}).`,
    ...fields.filter(([, value]) => value !== null && value !== undefined && value !== '').map(([field, value]) => `${field}: ${value}`),
  ].join('\n');

  const payload = JSON.stringify({
    from: 'Self-Maid Requests <requests@notify.selfmaidllc.com>',
    to: ['selfmaid1981@gmail.com'],
    subject: `${testLabel}Self-Maid ${label} Request #${id}`,
    text,
  });

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `selfmaid-intake/${kind}/${id}`,
        },
        body: payload,
        signal: AbortSignal.timeout(3500),
      });
      if (response.ok) return;
      if (response.status < 500 && response.status !== 429) {
        console.error('Self-Maid intake email rejected', { id, kind, status: response.status });
        return;
      }
    } catch {
      // A retry uses the same Resend idempotency key if the first request was accepted.
    }
  }
  console.error('Self-Maid intake email delivery could not be initiated', { id, kind });
}

export async function intake(req,res,kind) {
  res.setHeader('Cache-Control','no-store');
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const url=process.env.TRIO_HUB_URL, key=process.env.TRIO_HUB_KEY;
  if(!url || !key) return res.status(503).json({error:'Inquiry service is temporarily unavailable'});
  try {
    const raw=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!raw || typeof raw!=='object' || Array.isArray(raw) || JSON.stringify(raw).length>MAX_BODY) return res.status(400).json({error:'Invalid request'});
    const normalized=normalizeIntake(raw,kind);
    if(normalized.error) return res.status(normalized.status).json({error:normalized.error});
    const body=normalized.body;
    const name=String(body.name || [body.firstName,body.lastName].filter(Boolean).join(' ')).trim();
    const email=typeof body.email==='string'?body.email.trim().toLowerCase():'';
    const phone=typeof body.phone==='string'?body.phone.trim():'';
    if(!name || name.length>200 || (!email && !phone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || (phone && (phone.replace(/\D/g,'').length<7 || phone.length>40))) return res.status(400).json({error:'Please enter a valid name and contact details'});
    const details=Object.fromEntries(fields.filter(k=>body[k]!==undefined).map(k=>[k,body[k]]));
    const isTest = email.endsWith("@example.invalid");
    const eventId=randomUUID();
    const payload={eventId,sourceLeadId:eventId,contact:{name,...(email?{email}:{}),...(phone?{phone}:{})},service:{type:typeof body.serviceType==='string'?body.serviceType:'unclassified',area:{city:body.city,state:body.state,zipCode:body.zipCode},notes:body.message||body.specialRequests||body.specialInstructions||''},isTest,consent:{contactAllowed:!isTest && body.contactAllowed===true},details:{...details,kind}};
    const target=new URL(url);target.searchParams.set('action','ingest');
    const response=await fetch(target,{method:'POST',headers:{'Content-Type':'application/json','x-trio-key':key},body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)});
    const data=await response.json().catch(()=>({}));
    if(!response.ok) return res.status(response.status).json({error:data.error||'Inquiry could not be submitted'});
    const id=data?.lead?.id;
    if (!(typeof id === 'string' && id.trim().length > 0) &&
       !(Number.isSafeInteger(id) && id > 0)) return res.status(502).json({error:'Inquiry was not confirmed by the receiving service'});
    if (isTest && data.lead.is_test !== true) return res.status(502).json({error:"The receiving service did not confirm test isolation"});
    if (!isTest && (kind === "quote" || kind === "booking")) await notifyOwner({ id, kind, name, email, phone, details, isTest });
    return res.status(201).json({success:true,leadId:String(id),quoteId:kind==='quote'?String(id):undefined,bookingId:kind==='booking'?String(id):undefined,message:'Request received. We will contact you to confirm details.'});
  } catch {
    return res.status(503).json({error:'Inquiry service unavailable. Please try again or call us.'});
  }
}
