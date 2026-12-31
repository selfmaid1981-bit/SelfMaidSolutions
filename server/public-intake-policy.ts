// Public requests are inquiries, never price approval or payment authorization.
export function publicQuoteInput(raw: Record<string, unknown>) {
  if (raw.contactAllowed !== true) throw new Error("Permission to contact you about this request is required.");
  return {
    name: raw.name, email: raw.email, phone: raw.phone,
    serviceType: raw.serviceType, propertySize: raw.propertySize,
    customSqFt: raw.customSqFt, frequency: raw.frequency, addOns: raw.addOns,
    // Existing database column is non-null. Zero is an internal pending-review sentinel, not a quote.
    estimatedPrice: 0,
  };
}
export function publicBookingInput(raw: Record<string, unknown>) {
  if (raw.skipPayment !== true) throw new Error("Online payment requires a separately approved quote. Submit a request for review.");
  if (raw.agreedToTerms !== true) throw new Error("Acknowledge that scheduling and pricing require approval.");
  return {
    firstName: raw.firstName, lastName: raw.lastName, email: raw.email, phone: raw.phone,
    serviceType: raw.serviceType, address: raw.address, city: raw.city, state: raw.state, zipCode: raw.zipCode,
    preferredDate: raw.preferredDate, preferredTime: raw.preferredTime,
    specialInstructions: raw.specialInstructions, quoteId: raw.quoteId,
    amount: 0, discountApplied: 0, discountSource: null,
  };
}
