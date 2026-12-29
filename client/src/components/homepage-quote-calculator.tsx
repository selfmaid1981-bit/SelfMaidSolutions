import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { Calculator, BedDouble, Bath, Ruler, Phone, PawPrint, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import {
  sqFtServiceTypes as serviceTypes,
  homepageFrequencyOptions as frequencyOptions,
  parseSqFt,
  estimateSqFt,
  calculateQuotePrice,
} from '@/lib/services';

export function HomepageQuoteCalculator() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [serviceType, setServiceType] = useState('residential');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [sqft, setSqft] = useState('');
  const [pets, setPets] = useState('no');
  const [frequency, setFrequency] = useState('onetime');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'calc' | 'info'>('calc');

  const selectedService = serviceTypes.find(s => s.value === serviceType);
  const selectedFrequency = frequencyOptions.find(f => f.value === frequency) || frequencyOptions[0];

  const estimatedSqFt = useMemo(() => {
    const sqFtInput = parseSqFt(sqft);
    if (sqFtInput > 0) return sqFtInput;
    return estimateSqFt(parseInt(bedrooms) || 0, parseFloat(bathrooms) || 0);
  }, [bedrooms, bathrooms, sqft]);

  const price = useMemo(() => {
    return calculateQuotePrice({
      serviceType,
      customSqFt: estimatedSqFt > 0 ? String(estimatedSqFt) : '',
      frequency,
      selectedAddOns: [],
      bedrooms,
      bathrooms,
      pets,
    });
  }, [serviceType, sqft, estimatedSqFt, frequency, bedrooms, bathrooms, pets]);

  const basePrice = useMemo(() => {
    return calculateQuotePrice({
      serviceType,
      customSqFt: estimatedSqFt > 0 ? String(estimatedSqFt) : '',
      frequency: 'onetime',
      selectedAddOns: [],
      bedrooms,
      bathrooms,
      pets: 'no',
    });
  }, [serviceType, sqft, estimatedSqFt, bedrooms, bathrooms]);

  const sizeLabel = parseSqFt(sqft) > 0
    ? `${estimatedSqFt.toLocaleString()} sq ft`
    : estimatedSqFt > 0
      ? `~${estimatedSqFt} sq ft (${bedrooms || 0} bed / ${bathrooms || 0} bath)`
      : null;

  const saveQuoteMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/quotes', {
        name,
        email,
        phone: phone || null,
        serviceType: selectedService?.label || serviceType,
        propertySize: sizeLabel,
        customSqFt: estimatedSqFt > 0 ? estimatedSqFt : null,
        frequency: selectedFrequency.label,
        addOns: pets === 'yes' ? ['Pet Surcharge'] : [],
        estimatedPrice: price,
      });
      const data = await res.json();
      if (!data.quoteId) throw new Error('The quote was not confirmed. Please try again or call us.');
      return data;
    },
    onSuccess: (data) => {
      toast({ title: "Quote Saved!", description: "Your request was received. Continue to provide booking preferences." });
      const params = new URLSearchParams({
        quoteId: data.quoteId,
        serviceType: selectedService?.label || '',
        estimatedPrice: price.toString(),
        quoteName: name,
        quoteEmail: email,
        quotePhone: phone,
        frequency: selectedFrequency.label,
        propertySize: sizeLabel || '',
        bedrooms: bedrooms || '',
        bathrooms: bathrooms || '',
      });
      if (pets === 'yes') params.set('pets', 'yes');
      setLocation(`/booking?${params.toString()}`);
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to save quote.", variant: "destructive" });
    },
  });

  const handleContinue = () => {
    if (!serviceType || estimatedSqFt <= 0) {
      toast({ title: "Missing Details", description: "Please select a service and enter your home size.", variant: "destructive" });
      return;
    }
    setStep('info');
  };

  const handleSubmit = () => {
    if (!name || !email) {
      toast({ title: "Missing Info", description: "Please provide your name and email.", variant: "destructive" });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ title: "Invalid Email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }
    saveQuoteMutation.mutate();
  };

  const handleSeeFullQuote = () => {
    const params = new URLSearchParams();
    if (serviceType) params.set('service', serviceType);
    if (bedrooms) params.set('beds', bedrooms);
    if (bathrooms) params.set('baths', bathrooms);
    if (parseSqFt(sqft) > 0) params.set('sqft', String(estimatedSqFt));
    setLocation(`/quote?${params.toString()}`);
  };

  const selectClass = "sm-estimate-field sm-estimate-select";
  const inputClass = "sm-estimate-field";

  return (
    <section className="sm-estimate sm-estimate-home" id="instant-quote" aria-labelledby="instant-quote-heading">
      <div className="sm-estimate-shell sm-estimate-home-layout">
        <div className="sm-estimate-intro">
          <div className="sm-estimate-kicker">The Self-Maid estimate</div>
          <h2 id="instant-quote-heading">A cleaner home starts here.</h2>
          <p>Tell us about your space and see an estimate tailored to your cleaning needs.</p>
          <img className="sm-estimate-mascot" src="/shyne-mascot.webp" alt="Shyne, the Self-Maid superhero mascot" width="480" height="480" loading="lazy" />
        </div>
        <div className="sm-estimate-card">
          <div className="sm-estimate-card-head">
            <span className="sm-estimate-icon"><Calculator className="h-5 w-5" aria-hidden="true" /></span>
            <h3>Instant cleaning estimate</h3>
          </div>
          <div className="sm-estimate-card-body">
            {step === 'calc' ? (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="home-quote-bedrooms" className="sm-estimate-label mb-1.5 flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5 text-gray-400" /> Bedrooms
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      placeholder="e.g. 3"
                      value={bedrooms}
                      onChange={e => setBedrooms(e.target.value)}
                      className={inputClass}
                      id="home-quote-bedrooms" data-testid="home-quote-bedrooms"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-quote-bathrooms" className="sm-estimate-label mb-1.5 flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-gray-400" /> Bathrooms
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.5"
                      placeholder="e.g. 2"
                      value={bathrooms}
                      onChange={e => setBathrooms(e.target.value)}
                      className={inputClass}
                      id="home-quote-bathrooms" data-testid="home-quote-bathrooms"
                    />
                  </div>
                </div>

                <div>
                  <label className="sm-estimate-label mb-1.5 block">Type of Service</label>
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={serviceType}
                      onChange={e => setServiceType(e.target.value)}
                      className={selectClass}
                      aria-label="Cleaning service" data-testid="home-quote-service"
                    >
                      {serviceTypes.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    <select
                      value={frequency}
                      onChange={e => setFrequency(e.target.value)}
                      className={selectClass}
                      aria-label="Cleaning frequency" data-testid="home-quote-frequency"
                    >
                      {frequencyOptions.map(f => (
                        <option key={f.value} value={f.value}>
                          {f.label}{f.discount > 0 ? ` (-${Math.round(f.discount * 100)}%)` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="home-quote-sqft" className="sm-estimate-label mb-1.5 flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-gray-400" /> Sq Ft
                      <span className="text-gray-400 text-[10px]">(optional)</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder={estimatedSqFt > 0 && !sqft ? `~${estimatedSqFt}` : 'e.g. 1500'}
                      value={sqft}
                      onChange={e => setSqft(e.target.value.replace(/[^0-9]/g, ''))}
                      className={inputClass}
                      id="home-quote-sqft" data-testid="home-quote-sqft"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-quote-pets" className="sm-estimate-label mb-1.5 flex items-center gap-1">
                      <PawPrint className="w-3.5 h-3.5 text-gray-400" /> Pets?
                    </label>
                    <select
                      value={pets}
                      onChange={e => setPets(e.target.value)}
                      className={selectClass}
                      id="home-quote-pets" data-testid="home-quote-pets"
                    >
                      <option value="no">No pets</option>
                      <option value="yes">Yes (+$25)</option>
                    </select>
                  </div>
                </div>

                {price > 0 && (
                  <div className="sm-estimate-total" aria-live="polite" data-testid="home-quote-result">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Your Estimated Price</p>
                    <p className="sm-estimate-price" data-testid="home-quote-price">${price}</p>
                    <p className="text-gray-500 text-xs mt-1">{selectedService?.label} · {selectedFrequency.label}</p>
                  </div>
                )}

                <button
                  onClick={handleContinue}
                  disabled={!serviceType || estimatedSqFt <= 0}
                  className="sm-estimate-primary w-full flex items-center justify-center gap-2"
                  data-testid="home-quote-continue"
                >
                  {price > 0 ? (
                    <>Calculate Price</>
                  ) : (
                    <>
                      <Calculator className="w-4 h-4" />
                      Calculate Price
                    </>
                  )}
                </button>

                <button
                  onClick={handleSeeFullQuote}
                  className="w-full text-gray-400 hover:text-[#C6A969] text-xs py-1 transition-colors"
                >
                  Need add-ons or more options? See full calculator →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="sm-estimate-total">
                  <p className="text-gray-500 text-xs">Your Quote</p>
                  <p className="sm-estimate-price">${price}</p>
                  <p className="text-gray-500 text-xs">{selectedService?.label} · {sizeLabel}</p>
                </div>

                <div>
                  <label htmlFor="home-quote-name" className="sm-estimate-label mb-1.5 block">Name *</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className={inputClass}
                    id="home-quote-name" data-testid="home-quote-name"
                  />
                </div>
                <div>
                  <label htmlFor="home-quote-email" className="sm-estimate-label mb-1.5 block">Email *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={inputClass}
                    id="home-quote-email" data-testid="home-quote-email"
                  />
                </div>
                <div>
                  <label htmlFor="home-quote-phone" className="sm-estimate-label mb-1.5 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-gray-400" /> Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="(334) 555-0100"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className={inputClass}
                    id="home-quote-phone" data-testid="home-quote-phone"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={saveQuoteMutation.isPending}
                  className="sm-estimate-primary w-full flex items-center justify-center gap-2"
                  data-testid="home-quote-submit"
                >
                  {saveQuoteMutation.isPending ? 'Saving...' : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Save Quote & Continue to Booking
                    </>
                  )}
                </button>

                <button
                  onClick={() => setStep('calc')}
                  className="w-full text-gray-400 hover:text-[#C6A969] text-xs py-1 transition-colors"
                >
                  ← Back to calculator
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
