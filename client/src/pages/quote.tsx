import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { SEOHead } from '@/components/ui/seo-head';
import { CleaningHeader, CleaningFooter, CleaningPhotoIntro } from '@/components/cleaning-public';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Check, Phone } from 'lucide-react';
import { sqFtServiceTypes as serviceTypes, fullQuoteFrequencyOptions as frequencyOptions, addOnServices as addOns, parseSqFt } from '@/lib/services';

export default function Quote() {
  const { toast } = useToast();
  const [service, setService] = useState('');
  const [frequency, setFrequency] = useState('onetime');
  const [size, setSize] = useState('');
  const [condition, setCondition] = useState('');
  const [scopeNotes, setScopeNotes] = useState('');
  const [evidenceReady, setEvidenceReady] = useState(false);
  const validArea = /^[1-9]\d*$/.test(size) && Number.isSafeInteger(Number(size)) && Number(size) <= 100000;
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [requestId, setRequestId] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const initialService = q.get('service');
    if (initialService && serviceTypes.some(s => s.value === initialService)) setService(initialService);
    setBedrooms(q.get('beds') || '');
    setBathrooms(q.get('baths') || '');
    const sqft = parseSqFt(q.get('sqft'));
    if (sqft > 0) setSize(String(sqft));
  }, []);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!validArea || !condition || !evidenceReady) throw new Error('Enter actual cleanable square footage, condition and confirm evidence readiness.');
      const area = Number(size);
      const details = [area > 0 ? `${area} sq ft (customer-reported, unverified)` : 'Cleanable area not yet verified',
        bedrooms ? `${bedrooms} bedrooms` : '', bathrooms ? `${bathrooms} bathrooms` : ''].filter(Boolean).join(' · ');
      const res = await apiRequest('POST', '/api/quotes', {
        name: name.trim(), email: email.trim(), phone: phone.trim() || null,
        serviceType: serviceTypes.find(s => s.value === service)?.label || service,
        propertySize: details, customSqFt: area, bedrooms, bathrooms, condition, scopeNotes, evidenceReady,
        frequency: frequencyOptions.find(f => f.value === frequency)?.label || frequency,
        addOns: selected.map(id => addOns.find(a => a.id === id)?.label || id),
        contactAllowed: consent
      });
      const data = await res.json();
      if (!data?.quoteId) throw new Error('The request could not be confirmed. Please call us before retrying.');
      return data;
    },
    onSuccess: (data) => setRequestId(String(data.quoteId)),
    onError: (error: Error) => toast({ title: 'Request not confirmed', description: error.message, variant: 'destructive' }),
  });

  return (
    <div className="cleaning-public min-h-screen">
      <SEOHead title="Request a Personalized Cleaning Estimate | Self-Maid"
        description="Tell us about your property and cleaning needs. Self-Maid reviews the requested scope, cleanable square footage and condition before confirming your quote." />
      <CleaningHeader />
      <CleaningPhotoIntro scene="quote" label="Personalized estimates" title="A clean made for your space."
        description="Every property is different. Your estimate should reflect the work your space actually needs." />
      <section className="sm-estimate sm-quote-page" aria-label="Personalized estimate request">
        <div className="sm-estimate-shell">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Card className="sm-estimate-card sm-quote-card">
              <CardHeader><CardTitle className="sm-estimate-heading">Request your estimate</CardTitle></CardHeader>
              <CardContent>
                {requestId ? (
                  <div role="status" className="space-y-4 rounded-xl border p-6">
                    <Check className="h-8 w-8 text-primary" aria-hidden="true" />
                    <h2 className="text-xl font-semibold">Your request is received.</h2>
                    <p>We will review your details, ask for current property photos or video and verify the cleanable area before confirming a quote. No payment is due and no appointment has been reserved.</p>
                    <p className="text-sm text-muted-foreground">Request reference: {requestId}</p>
                    <Button variant="outline" asChild><a href="/">Return to Self-Maid</a></Button>
                  </div>
                ) : (
                  <form className="space-y-6" onSubmit={e => {
                    e.preventDefault();
                    if (!service || !validArea || !condition || !evidenceReady || !name.trim() || !email.trim() || !consent || mutation.isPending) return;
                    mutation.mutate();
                  }}>
                    <fieldset className="space-y-4">
                      <legend className="font-semibold text-lg mb-3">Your property and cleaning needs</legend>
                      <div className="space-y-2"><Label htmlFor="service-type">Service needed *</Label>
                        <Select value={service} onValueChange={setService}>
                          <SelectTrigger id="service-type" data-testid="quote-service-select"><SelectValue placeholder="Choose a cleaning service" /></SelectTrigger>
                          <SelectContent>{serviceTypes.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2"><Label htmlFor="frequency">Service frequency</Label>
                        <Select value={frequency} onValueChange={setFrequency}>
                          <SelectTrigger id="frequency" data-testid="quote-frequency-select"><SelectValue /></SelectTrigger>
                          <SelectContent>{frequencyOptions.map(f => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div><Label htmlFor="bedrooms">Bedrooms (optional)</Label><Input id="bedrooms" type="number" min="0" max="100" value={bedrooms} onChange={e => setBedrooms(e.target.value)} data-testid="quote-bedrooms-input" /></div>
                        <div><Label htmlFor="bathrooms">Bathrooms (optional)</Label><Input id="bathrooms" type="number" min="0" max="100" step="0.5" value={bathrooms} onChange={e => setBathrooms(e.target.value)} data-testid="quote-bathrooms-input" /></div>
                      </div>
                      <div className="space-y-2"><Label htmlFor="sqft">Cleanable square footage *</Label>
                        <Input id="sqft" type="number" min="1" max="100000" step="1" required placeholder="e.g. 2500" value={size} onChange={e => setSize(e.target.value)} data-testid="quote-sqft-input" />
                        <p className="text-xs text-muted-foreground">Enter actual square footage of all areas to be cleaned, not an estimate based on bedrooms. If unsure, check your property records or measure first.</p>
                      </div>
                      <div className="space-y-2"><Label htmlFor="condition">Current property condition *</Label><select id="condition" required className="w-full rounded-md border bg-background p-3" value={condition} onChange={e=>setCondition(e.target.value)}><option value="">Choose the most accurate description</option><option value="maintained">Regularly maintained; light buildup</option><option value="moderate">Moderate dust, grease or soap buildup</option><option value="heavy">Heavy buildup, neglected areas or significant pet hair</option><option value="specialty">Post-construction, extensive clutter or unusual conditions</option></select></div>
                      <div><Label htmlFor="scope-notes">Anything else we should know?</Label><textarea id="scope-notes" maxLength={1500} className="w-full rounded-md border bg-background p-3" value={scopeNotes} onChange={e=>setScopeNotes(e.target.value)} placeholder="Occupancy, pets, buildup, additional rooms, special surfaces or areas excluded" /></div>
                      <label className="flex items-start gap-3 rounded-lg border p-3 text-sm"><input type="checkbox" required checked={evidenceReady} onChange={e=>setEvidenceReady(e.target.checked)} className="mt-1" />I understand current photos or a video of the cleaning areas are required before pricing can be confirmed. I will provide them via the requested submission method.</label>
                      <div className="space-y-2"><p className="font-medium">Additional services (optional)</p>
                        {addOns.map(a => <label key={a.id} className="flex items-start gap-3 text-sm"><input type="checkbox" checked={selected.includes(a.id)} onChange={() => setSelected(prev => prev.includes(a.id) ? prev.filter(id => id !== a.id) : [...prev, a.id])} className="mt-0.5 h-4 w-4" data-testid={`addon-${a.id}`} />{a.label}</label>)}
                      </div>
                    </fieldset>
                    <fieldset className="space-y-4 border-t pt-4">
                      <legend className="font-semibold text-lg mb-3">How should we reach you?</legend>
                      <div><Label htmlFor="customer-name">Name *</Label><Input id="customer-name" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} data-testid="input-customer-name" /></div>
                      <div><Label htmlFor="customer-email">Email *</Label><Input id="customer-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} data-testid="input-customer-email" /></div>
                      <div><Label htmlFor="customer-phone">Phone (optional)</Label><Input id="customer-phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} data-testid="input-customer-phone" /></div>
                      <label className="flex items-start gap-3 rounded-lg border p-3 text-sm"><input type="checkbox" className="mt-1 h-4 w-4" checked={consent} required onChange={e => setConsent(e.target.checked)} />I agree to be contacted about this estimate request. This does not authorize unrelated marketing.</label>
                    </fieldset>
                    <Button type="submit" className="sm-estimate-primary w-full" disabled={!service || !validArea || !condition || !evidenceReady || !consent || mutation.isPending} data-testid="button-save-quote">{mutation.isPending ? 'Submitting…' : 'Request personalized estimate'}</Button>
                  </form>
                )}
              </CardContent>
            </Card>
            <Card className="sm-estimate-card sm-quote-card sm-quote-summary self-start">
              <CardHeader><CardTitle className="sm-estimate-heading">What happens next</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <ol className="space-y-4 list-decimal pl-5">
                  <li><strong>Review your request.</strong> We verify what you need cleaned and the actual cleanable square footage.</li>
                  <li><strong>Confirm condition.</strong> We'll ask for current photos or a video of the requested areas, including any heavy buildup. Please avoid sending sensitive images until we confirm the submission method.</li>
                  <li><strong>Receive your quote.</strong> We calculate required labor using the applicable service rate, confirm scope and price, then discuss availability. Inaccurate details or changed conditions may require a revised quote or rescheduling. Your request is not a booking or a payment commitment.</li>
                </ol>
                <a href="tel:+13346694824" className="flex items-center gap-2 text-primary font-semibold"><Phone className="h-4 w-4" aria-hidden="true" />Questions? (334) 669-4824</a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <CleaningFooter />
    </div>
  );
}
