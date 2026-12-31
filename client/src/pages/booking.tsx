import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { SEOHead } from '@/components/ui/seo-head';
import { CleaningHeader, CleaningFooter, CleaningPhotoIntro } from "@/components/cleaning-public";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { AlertTriangle, CheckCircle, Shield, Clock, Star } from 'lucide-react';
import { quoteServiceTypes } from '@/lib/services';

export default function Booking() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('AL');
  const [zipCode, setZipCode] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [serviceType, setServiceType] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [customSqFt, setCustomSqFt] = useState<number | null>(null);
  const [condition,setCondition]=useState('');
  const [evidenceReady,setEvidenceReady]=useState(false);
  
  // Quote data from URL params
  const [quoteData, setQuoteData] = useState<any>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const quoteId = params.get('quoteId');
    const serviceType = params.get('serviceType');
    const quoteName = params.get('quoteName');
    const quoteEmail = params.get('quoteEmail');
    const quotePhone = params.get('quotePhone');
    const prefDate = params.get('preferredDate');
    const prefTime = params.get('preferredTime');

    const frequency = params.get('frequency');
    const propertySize = params.get('propertySize');
    const customSqFt = params.get('customSqFt');

    if (quoteId) {
      setQuoteData({
        quoteId,
        serviceType: serviceType || '',
        quoteName: quoteName || '',
        quoteEmail: quoteEmail || '',
        quotePhone: quotePhone || '',
        frequency: frequency || null,
        propertySize: propertySize || null,
        customSqFt: customSqFt ? parseInt(customSqFt, 10) || null : null,
      });

      setServiceType(serviceType || '');
      setPropertySize(propertySize || '');
      setCustomSqFt(customSqFt ? parseInt(customSqFt, 10) || null : null);

      if (quoteName) {
        const [first, last] = quoteName.split(' ');
        setFirstName(first || '');
        setLastName(last || '');
      }
      if (quoteEmail) setEmail(quoteEmail);
      if (quotePhone) setPhone(quotePhone);
      if (prefDate) setPreferredDate(prefDate);
      if (prefTime) setPreferredTime(prefTime);
    }
  }, []);

  const createBookingMutation = useMutation({
    mutationFn: async () => {
      const bookingData = {
        firstName,
        lastName,
        email,
        phone,
        serviceType: quoteData?.serviceType || serviceType,
        propertySize: quoteData?.propertySize || propertySize || null,
        customSqFt, condition, evidenceReady,
        address,
        city,
        state,
        zipCode,
        preferredDate,
        preferredTime,
        specialInstructions: specialInstructions || null,
        quoteId: quoteData?.quoteId || null,
      };

      const response = await apiRequest('POST', '/api/bookings', {
        ...bookingData, skipPayment: true, agreedToTerms,
      });
      const data = await response.json();
      if (!data?.bookingId) throw new Error('Appointment request could not be confirmed. Please call us before retrying.');
      return data;
    },
    onSuccess: () => {
      toast({
        title: 'Appointment request received',
        description: 'No appointment is reserved and no payment is due. We will review the property details and availability.',
      });
      setLocation('/');
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit booking. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToTerms) {
      toast({
        title: 'Terms Required',
        description: 'Please agree to the terms and disclaimers to proceed.',
        variant: 'destructive',
      });
      return;
    }

    if (!Number.isSafeInteger(customSqFt) || !customSqFt || customSqFt<=0 || customSqFt>100000 || !condition || !evidenceReady || !serviceType || !firstName || !lastName || !email || !phone || !address || !city || !zipCode || !preferredDate || !preferredTime) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    createBookingMutation.mutate();
  };

  return (
    <>
      <SEOHead
        title="Book Cleaning Service | Montgomery & Prattville AL | Self-Maid"
        description="Schedule your professional cleaning service in Montgomery and Prattville, AL. Request a cleaning appointment online. We will confirm availability and payment arrangements."
        noindex={true}
      />
      
      <div className="cleaning-public min-h-screen">
        <CleaningHeader />
        
        <CleaningPhotoIntro scene="booking" label="Booking request" title="Request a cleaning."
          description="Tell us where and when you’d like service. Self-Maid will confirm availability and the details before scheduling." />
        <section className="cleaning-booking" aria-label="Booking request form">
          <div className="cleaning-public-wrap cleaning-booking-form">
            <Card>
              <CardHeader>
                <CardTitle className="cleaning-content-title">Booking Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {quoteData && (
                    <Alert className="bg-slate-50 border-slate-200">
                      <AlertDescription>Estimate request: {quoteData.serviceType || 'Cleaning service'}. Pricing and scheduling remain pending review.</AlertDescription>
                    </Alert>
                  )}

                  {/* Disclaimer Alert */}
                  <Alert className="bg-slate-50 border-slate-200">
                    <AlertTriangle className="h-4 w-4 text-slate-600" />
                    <AlertDescription className="text-slate-700 text-sm space-y-2">
                      <p><strong>Important Disclaimer:</strong></p>
                      <p>Each quote must be approved by Self-Maid Cleaning Solutions. You will be contacted as soon as your booking request is received. Booking is not guaranteed by this website. Final confirmation is subject to Self-Maid's approval and service availability.</p>
                    </AlertDescription>
                  </Alert>

                  {/* Personal Information */}
                  {!quoteData && (
                    <div className="space-y-2">
                      <Label htmlFor="serviceType">Service Needed *</Label>
                      <select
                        id="serviceType"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="cleaning-application-control w-full rounded-md border px-3 py-2"
                        data-testid="booking-service-type"
                      >
                        <option value="">Select a service</option>
                        {quoteServiceTypes.map((service) => (
                          <option key={service.value} value={service.label}>{service.label}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Contact Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="John"
                          data-testid="input-first-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Doe"
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(334) 555-0100"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-3"><Label htmlFor="booking-sqft">Actual cleanable square footage *</Label><Input id="booking-sqft" type="number" min="1" max="100000" step="1" required value={customSqFt ?? ''} onChange={e=>setCustomSqFt(e.target.value ? Number(e.target.value) : null)} />
 <Label htmlFor="booking-condition">Current condition *</Label><select className="block w-full rounded-md border bg-background p-3" id="booking-condition" required value={condition} onChange={e=>setCondition(e.target.value)}><option value="">Select condition</option><option value="maintained">Regularly maintained</option><option value="moderate">Moderate buildup</option><option value="heavy">Heavy buildup</option><option value="specialty">Specialty / unusual conditions</option></select>
 <label className="flex items-start gap-2 text-sm"><input type="checkbox" required checked={evidenceReady} onChange={e=>setEvidenceReady(e.target.checked)}/>I understand photos or video are required before final pricing.</label></div>
 {/* Service Address */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Service Address</h3>
                    <div>
                      <Label htmlFor="address">Street Address *</Label>
                      <Input
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="123 Main St"
                        data-testid="input-address"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Montgomery"
                          data-testid="input-city"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          placeholder="AL"
                          maxLength={2}
                          data-testid="input-state"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        placeholder="36104"
                        data-testid="input-zip"
                      />
                    </div>
                  </div>

                  {/* Preferred Date/Time */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Preferred Appointment</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Preferred Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          data-testid="input-date"
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Preferred Time *</Label>
                        <Input
                          id="time"
                          type="time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          data-testid="input-time"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Special Instructions */}
                  <div>
                    <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                    <Textarea
                      id="instructions"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="e.g., Avoid using strong perfumes, focus on bedrooms, etc."
                      className="min-h-24"
                      data-testid="input-instructions"
                    />
                  </div>

                  <div className="rounded-lg border p-4 text-sm">
                    <strong>No payment is due with this request.</strong> Self-Maid will verify cleanable square footage, scope and current condition evidence before providing a final estimate and confirming availability.
                  </div>

                  {/* Terms Agreement */}
                  <div className="flex items-start space-x-2 bg-muted/30 p-4 rounded-lg">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="w-4 h-4 mt-1 text-primary"
                      data-testid="checkbox-terms"
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                      I understand that pricing and scheduling require Self-Maid’s review and approval. I agree to be contacted about this specific request.
                    </label>
                  </div>

                  <Button
                    type="submit"
                    disabled={createBookingMutation.isPending}
                    className="w-full"
                    size="lg"
                    data-testid="button-submit-booking"
                  >
                    {createBookingMutation.isPending ? 'Processing...' : 'Submit Booking Request'}
                  </Button>
                  <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      5.0 Google Rating
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-emerald-500" />
                      Fully Insured
                    </span>
                    <span>·</span>
                    <span>500+ Homes Cleaned</span>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              <p>Need help? Call us at <a href="tel:334-669-4824" className="text-primary hover:underline">(334) 669-4824</a></p>
            </div>
          </div>
        </section>

        <CleaningFooter />
      </div>
    </>
  );
}
