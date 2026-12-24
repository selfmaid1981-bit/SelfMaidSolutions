import { randomUUID } from 'node:crypto';
const MAX_BODY = 12000;
const fields = ['projectType','company','budget','message','serviceType','propertySize','customSqFt','frequency','addOns','estimatedPrice','zipCode','city','state','address','requestedDate','preferredTime','specialRequests','answers','recommendedTier','quoteId','discountApplied'];
async function notifyOwner({ id, kind, name, email, phone, details, isTest }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Self-Maid intake email is unconfigured', { id, kind });
    return;
  }

  const testLabel = isTest ? "[TEST] " : "";
  const label = kind === 'quote' ? 'Quote' : kind === 'booking' ? 'Booking' : 'Contact';
  const fields = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Service', details.serviceType],
    ['Requested date', details.requestedDate],
    ['Preferred time', details.preferredTime],
    ['City', details.city],
    ['Estimate', details.estimatedPrice],
  ];
  const text = [
    `${testLabel}Self-Maid received a new ${label.toLowerCase()} request (Trinity #${id}).`,
    ...fields.filter(([, value]) => value !== null && value !== undefined && value !== '').map(([field, value]) => `${field}: ${value}`),
  ].join('\n');

  const payload = JSON.stringify({
    from: 'Self-Maid Requests <requests@notify.selfmaidllc.com>',
    to: ['selfmaidclean@outlook.com'],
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


const pricing = {
  'standard house cleaning': [120, 0.13],
  'residential cleaning': [120, 0.13],
  'deep cleaning': [250, 0.195],
  'move-out cleaning': [325, 0.228],
  'move in/out': [325, 0.228],
  'apartment turnover': [108, 0.171],
  'short term rental': [95, 0.114],
  'commercial/office cleaning': [180, 0.163],
  'construction cleanup': [400, 0.293],
};
async function notifyCustomer({ id, kind, email, details }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'unconfigured';
  const service = typeof details.serviceType === 'string' ? details.serviceType.trim().toLowerCase() : '';
  const rule = Object.hasOwn(pricing, service) ? pricing[service] : null;
  const rawSize = String(details.customSqFt || details.propertySize || '').trim().replace(/,/g, '');
  const match = rawSize.match(/^(\d{1,5})(?:\s*(?:sq\.?\s*ft\.?|sqft))?$/i);
  const sqft = match ? Number(match[1]) : 0;
  const estimate = rule && sqft >= 100 && sqft <= 20000 ? Math.max(rule[0], Math.round(sqft * rule[1])) : null;
  const price = estimate !== null
    ? 'Preliminary base estimate: 
  res.setHeader('Cache-Control','no-store');
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const url=process.env.TRIO_HUB_URL, key=process.env.TRIO_HUB_KEY;
  if(!url || !key) return res.status(503).json({error:'Inquiry service is temporarily unavailable'});
  try {
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!body || typeof body!=='object' || Array.isArray(body) || JSON.stringify(body).length>MAX_BODY) return res.status(400).json({error:'Invalid request'});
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
    let customerEmailStatus = 'not_applicable';
    if (!isTest && email && body.contactAllowed === true && ['quote','booking','contact'].includes(kind)) {
      customerEmailStatus = await notifyCustomer({ id, kind, email, details });
      if (customerEmailStatus !== 'accepted') console.error('Customer response not confirmed', { id, kind, customerEmailStatus });
    }
    if (kind === 'quote' || kind === 'booking' || kind === 'contact') await notifyOwner({ id, kind, name, email, phone, details, isTest });
    return res.status(201).json({success:true,customerEmailStatus,leadId:String(id),quoteId:kind==='quote'?String(id):undefined,bookingId:kind==='booking'?String(id):undefined,message:'Request received. We will contact you to confirm details.'});
  } catch {
    return res.status(503).json({error:'Inquiry service unavailable. Please try again or call us.'});
  }
}
 + estimate + ' before any add-ons or recurring-service adjustments.'
    : rule ? 'Base pricing starts at 
  res.setHeader('Cache-Control','no-store');
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const url=process.env.TRIO_HUB_URL, key=process.env.TRIO_HUB_KEY;
  if(!url || !key) return res.status(503).json({error:'Inquiry service is temporarily unavailable'});
  try {
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!body || typeof body!=='object' || Array.isArray(body) || JSON.stringify(body).length>MAX_BODY) return res.status(400).json({error:'Invalid request'});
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
    if (kind === "quote" || kind === "booking") await notifyOwner({ id, kind, name, email, phone, details, isTest });
    return res.status(201).json({success:true,leadId:String(id),quoteId:kind==='quote'?String(id):undefined,bookingId:kind==='booking'?String(id):undefined,message:'Request received. We will contact you to confirm details.'});
  } catch {
    return res.status(503).json({error:'Inquiry service unavailable. Please try again or call us.'});
  }
}
 + rule[0] + '; we will confirm your total after reviewing the scope.'
    : 'We will confirm pricing after reviewing your service requirements.';
  const text = [
    'Thank you for contacting Self-Maid, LLC. Your request has been received (reference #' + id + ').',
    kind === 'booking' ? 'Your preferred appointment is a request, not a confirmed booking.' : price,
    'Final pricing depends on property condition, scope and approved discounts.',
    'Request your preferred appointment: https://selfmaidllc.com/booking',
    'We will confirm availability before scheduling. Reply with any missing property details or questions.',
    'Self-Maid, LLC'
  ].join('\n\n');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Idempotency-Key': 'selfmaid-customer/' + kind + '/' + id },
      body: JSON.stringify({ from: 'Self-Maid Requests <requests@notify.selfmaidllc.com>', reply_to: 'selfmaidclean@outlook.com', to: [email], subject: kind === 'booking' ? 'Your Self-Maid booking request' : 'Your Self-Maid cleaning estimate', text }),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return 'failed';
    const result = await response.json().catch(() => ({}));
    return typeof result.id === 'string' && result.id ? 'accepted' : 'unverified';
  } catch { return 'unverified'; }
}

export async function intake(req,res,kind) {
  res.setHeader('Cache-Control','no-store');
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const url=process.env.TRIO_HUB_URL, key=process.env.TRIO_HUB_KEY;
  if(!url || !key) return res.status(503).json({error:'Inquiry service is temporarily unavailable'});
  try {
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!body || typeof body!=='object' || Array.isArray(body) || JSON.stringify(body).length>MAX_BODY) return res.status(400).json({error:'Invalid request'});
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
    if (kind === "quote" || kind === "booking") await notifyOwner({ id, kind, name, email, phone, details, isTest });
    return res.status(201).json({success:true,leadId:String(id),quoteId:kind==='quote'?String(id):undefined,bookingId:kind==='booking'?String(id):undefined,message:'Request received. We will contact you to confirm details.'});
  } catch {
    return res.status(503).json({error:'Inquiry service unavailable. Please try again or call us.'});
  }
}
