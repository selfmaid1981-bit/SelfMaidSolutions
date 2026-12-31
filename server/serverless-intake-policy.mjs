// Serverless Self-Maid intake is request-only until scope, condition and price are approved.
const quoteFields = ['name','email','phone','serviceType','propertySize','customSqFt','frequency','addOns'];
const bookingFields = ['firstName','lastName','email','phone','serviceType','propertySize','customSqFt','address','city','state','zipCode','preferredDate','preferredTime','specialInstructions'];
export function normalizeIntake(body, kind) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return {error:'Invalid request',status:400};
  if (kind !== 'quote' && kind !== 'booking') return {error:'Invalid request type',status:400};
  if (kind === 'quote' && body.contactAllowed !== true) return {error:'Permission to contact you about this estimate is required.',status:400};
  if (kind === 'booking' && (body.skipPayment !== true || body.agreedToTerms !== true)) return {error:'Acknowledge pending pricing and scheduling; online payment is not authorized.',status:400};
  const selected = kind === 'quote' ? quoteFields : bookingFields;
  const clean = {};
  for (const key of selected) {
    const value = body[key];
    if (value === undefined || value === null) continue;
    if (key === 'customSqFt') {
      if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return {error:'Invalid square footage',status:400};
      clean[key] = value;
    } else if (key === 'addOns') {
      if (!Array.isArray(value) || value.length>30 || value.some(v=>typeof v!=='string'||v.length>150)) return {error:'Invalid add-ons',status:400};
      clean[key] = value;
    } else {
      if (typeof value !== 'string' || value.length > (key === 'specialInstructions' ? 2000 : 500)) return {error:'Invalid request field',status:400};
      clean[key] = value.trim();
    }
  }
  if (!clean.email || !clean.serviceType) return {error:'Email and service are required.',status:400};
  if (kind === 'booking') {
    if (!clean.firstName || !clean.lastName || !clean.address || !clean.city || !clean.state || !clean.zipCode || !clean.preferredDate || !clean.preferredTime) return {error:'Complete all required booking request fields.',status:400};
    clean.requestedDate = clean.preferredDate;
    clean.specialRequests = clean.specialInstructions;
  }
  // Only request-related communication: no marketing, quote linkage, price, discount, payment or assignment.
  clean.contactAllowed = true;
  return {body:clean};
}
