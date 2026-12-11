import { SEOHead } from '@/components/ui/seo-head';
import { Navigation } from '@/components/navigation';
import heroFallback from '@assets/89C624EB-3BF3-49AE-BA29-6CA4B6DA0ABB_1773813310714.png';
import { Link } from 'wouter';
import BeforeAfterGallery from '@/components/before-after-gallery';
import { VideoShowcase } from '@/components/video-showcase';
import { HomepageQuoteCalculator } from '@/components/homepage-quote-calculator';
import { TestimonialsSection } from '@/components/testimonials-section';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { ChatWidget } from '@/components/chat-widget';
import { useState } from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { BookingModal } from '@/components/booking-modal';

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://selfmaidllc.com/#business",
      "name": "Self-Maid Cleaning Solutions",
      "alternateName": "Self-Maid LLC",
      "description": "Professional cleaning services serving Montgomery, Prattville, Selma, Homewood, Clanton, and surrounding Alabama communities. Residential, commercial, Airbnb, move-in/out, and student dorm cleaning with 16 years of experience. Fully insured and bonded.",
      "url": "https://selfmaidllc.com",
      "telephone": "+1-334-669-4824",
      "email": "selfmaidclean@outlook.com",
      "foundingDate": "2009",
      "priceRange": "$65-$400",
      "currenciesAccepted": "USD",
      "paymentAccepted": "Cash, Credit Card, Debit Card, Check",
      "openingHours": "Mo-Su 07:00-20:00",
      "image": "https://selfmaidllc.com/og-image.jpg",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Montgomery",
        "addressRegion": "AL",
        "postalCode": "36117",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "32.3792",
        "longitude": "-86.3077"
      },
      "areaServed": [
        { "@type": "City", "name": "Montgomery", "sameAs": "https://en.wikipedia.org/wiki/Montgomery,_Alabama" },
        { "@type": "City", "name": "Prattville", "sameAs": "https://en.wikipedia.org/wiki/Prattville,_Alabama" },
        { "@type": "City", "name": "Selma", "sameAs": "https://en.wikipedia.org/wiki/Selma,_Alabama" },
        { "@type": "City", "name": "Homewood", "sameAs": "https://en.wikipedia.org/wiki/Homewood,_Alabama" },
        { "@type": "City", "name": "Clanton", "sameAs": "https://en.wikipedia.org/wiki/Clanton,_Alabama" },
        { "@type": "City", "name": "Millbrook" },
        { "@type": "City", "name": "Wetumpka" },
        { "@type": "City", "name": "Pike Road" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cleaning Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Residential Cleaning", "description": "Complete home cleaning starting at $80" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Commercial Cleaning", "description": "Professional office cleaning starting at $120" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Airbnb Cleaning", "description": "Vacation rental turnover starting at $65" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Move In/Out Cleaning", "description": "Deep cleaning for moving day starting at $150" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deep Cleaning", "description": "Intensive cleaning starting at $250" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Apartment Turnover", "description": "Property manager cleaning starting at $108" }}
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "500",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Sarah M." },
          "datePublished": "2025-10-15",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Self-Maid transformed our home! The team was professional, thorough, and left everything sparkling clean."
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Michael R." },
          "datePublished": "2025-09-20",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "reviewBody": "Best cleaning service in Montgomery. They've been cleaning our office for 2 years now. Highly recommend!"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/selfmaidcleaning",
        "https://www.instagram.com/selfmaidcleaning",
        "https://www.google.com/maps/search/Self-Maid+Cleaning+Solutions+Montgomery+AL",
        "https://www.yelp.com/search?find_desc=Self-Maid+Cleaning&find_loc=Montgomery%2C+AL"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://selfmaidllc.com/#website",
      "url": "https://selfmaidllc.com",
      "name": "Self-Maid Cleaning Solutions",
      "publisher": { "@id": "https://selfmaidllc.com/#business" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What areas do you serve in Alabama?", "acceptedAnswer": { "@type": "Answer", "text": "We serve Montgomery, Prattville, Selma, Homewood, Clanton, Millbrook, Wetumpka, Pike Road, and surrounding communities in central Alabama." }},
        { "@type": "Question", "name": "Are you insured and bonded?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Self-Maid Cleaning Solutions is fully insured and bonded. All team members undergo comprehensive background checks." }},
        { "@type": "Question", "name": "How much do your cleaning services cost?", "acceptedAnswer": { "@type": "Answer", "text": "Prices start at $65 for Airbnb cleaning, $80 for residential, $108 for apartment turnover, $120 for commercial, $150 for move-in/out, and $250 for deep cleaning." }},
        { "@type": "Question", "name": "Do you use eco-friendly products?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, we use safe, non-toxic, eco-friendly cleaning products that are safe for your family and pets." }}
      ]
    }
  ]
};

const phone = '(334) 669-4824';
const phoneHref = 'tel:+13346694824';
const cover = 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/VTkQiSEez_6Y0EVsZaetW/selfmaid-home-hero-c9-l9-t-q-aum1C8vf.jpg';
const featureCards = [
  ['Residential Cleaning', 'Weekly, biweekly or occasional cleaning for kitchens, bathrooms and living spaces.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/D6APBR0qQc4r-Mv-lUqcd/professional-house-c-e14d1c08-hfd-1f-vio-lng21CbB.jpg', '/services'],
  ['Deep Cleaning', 'A top-to-bottom reset for rooms that need more attention.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/IQ66tPGTyeUoWZWa1H0HN/deep-cleaning-kitche-676b17fb-8-ikd-xy-5-d-kAwtj9gn.jpg', '/services'],
  ['Commercial & Office', 'Routine cleaning for offices and other workplaces.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/pzTRap9cVuivYkDRD-fgx/commercial-office-cl-ccd81be4-cst-bza-xt-e0nVoCxw.jpg', '/services'],
  ['Airbnb & Rental Turnover', 'Turnover cleaning to get your rental ready for the next guest.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/_6JBVe4w1C273yCi1DqQA/airbnb-vacation-rent-f4a32ec6-dzs-8-im-8-p-RYplcruO.jpg', '/airbnb-cleaning'],
  ['Move-In / Move-Out', 'A detailed clean before you unpack or hand over the keys.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/kAr6s_5WQMZr-wM_xhCkI/move-out-cleaning-em-6d539a21-jpg-bh-il-wa-fi-2NzZNNH-.png', '/services'],
  ['Apartment Turnover', 'Make-ready cleaning for landlords and property managers.', 'https://assets.macaly-user-data.dev/ejwjlm89xb04lkuju2oobzht/jtw2foclgau9wavqhy5ad9p6/9zXbcPoZqDuRU7vLxFoSn/apartment-cleaning-p-7464443a-dj-o-fz-ypn-PaUcDmfT.jpg', '/services'],
] as const;
const cityLinks = [
  ['Montgomery', 'montgomery-al'], ['Prattville', 'prattville-al'], ['Selma', 'selma-al'],
  ['Clanton', 'clanton-al'], ['Millbrook', 'millbrook-al'], ['Homewood', 'homewood-al'],
  ['Wetumpka', 'wetumpka-al'], ['Pike Road', 'pike-road-al'],
] as const;

const bookingSteps = [
  ['Tell us what needs cleaning', 'Share your service type, the size of the space, and any rooms that need extra attention.'],
  ['Get a clear quote', 'Review the estimate and tell us if you need add-ons or a recurring schedule.'],
  ['Pick a time that works', 'Choose a date and tell us anything we should know before we arrive.'],
] as const;

const homepageFaqs = [
  ['Do I need to provide supplies?', 'No. We bring our own cleaning products and equipment. Tell us if you have a preference or a surface that needs special care.'],
  ['Do I need to be home?', 'No. Arrange access with us before your appointment, and we’ll confirm how to secure the space when we leave.'],
  ['Can I book recurring cleaning?', 'Yes. Ask about weekly, biweekly, or monthly cleaning when you request your quote.'],
] as const;

const primary = 'inline-flex min-h-12 items-center justify-center rounded-full bg-[#ddc28b] px-6 py-3 text-sm font-bold text-[#422733] hover:bg-[#e9d5a9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const secondary = 'inline-flex min-h-12 items-center justify-center rounded-full border border-[#a16e78] px-6 py-3 text-sm font-bold text-[#422733] hover:bg-[#f9e4df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

export default function Home() {
  const [isMobileBookingOpen, setIsMobileBookingOpen] = useState(false);
  return (
    <>
      <SEOHead
        title="Professional Cleaning in Central Alabama | Self-Maid LLC"
        description="Residential, commercial, deep cleaning and rental turnovers in Montgomery, Prattville, Selma, Clanton and nearby Central Alabama. Get a quote or call (334) 669-4824."
        ogTitle="Self-Maid LLC | Your Mess is Our Masterpiece"
        structuredData={structuredData}
      />
      <div className="sm-blush min-h-screen bg-[#fffafa] text-[#422733] pb-20 lg:pb-0">
        <Navigation />
        <main id="main-content">
          <style>{`
            @keyframes sm-masterpiece-reveal {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @media (prefers-reduced-motion: no-preference) {
              .sm-masterpiece-letter { animation: sm-masterpiece-reveal 1ms step-end both; }
            }
            .sm-blush .nav-top,
            .sm-blush .nav-scrolled {
              background: linear-gradient(115deg, #422733, #603b4b);
              border-bottom-color: #caae75;
            }
            .sm-blush .marble-bg {
              background: linear-gradient(125deg, #fffafa, #fcece7);
            }
            .sm-blush .deep-teal-bg {
              background: linear-gradient(120deg, #422733, #5a3546);
            }
            .sm-hero-paper {
              background-color: #fff7f5;
              background-image: radial-gradient(ellipse at 82% 12%, #f8d8c9 0, transparent 55%),
                radial-gradient(#a9627420 0.55px, transparent 0.55px);
              background-size: auto, 22px 22px;
            }
          `}</style>
          <section aria-labelledby="home-title" className="sm-hero-paper border-b border-[#ecd1cc]">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14 lg:py-20">
            <div className="min-w-0">
              <div className="mb-4 flex items-center gap-3">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#7d4055]">Professional cleaning in Central Alabama</p>
                <span aria-hidden="true" className="hidden h-px w-16 shrink-0 bg-[#c9aa6c] sm:block" />
              </div>
              <h1 id="home-title" className="font-serif text-[clamp(2.35rem,6.3vw,5.35rem)] font-normal leading-[1.05] tracking-tight">
                Your Mess is Our{' '}
                <em className="sm-masterpiece block w-fit whitespace-nowrap py-1 pr-2 font-normal text-[#9a5168]"><span className="sr-only">Masterpiece.</span><span aria-hidden="true">{Array.from('Masterpiece.').map((letter, index) => (
                  <span key={index} className="sm-masterpiece-letter" style={{ animationDelay: `${200 + index * 90}ms` }}>{letter}</span>
                ))}</span></em>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#624b55] sm:text-lg">Detail-driven cleaning for homes, offices and rentals. Serving Montgomery, Prattville, Selma, Clanton and the communities in between.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/quote" className={primary}>Get a free quote</Link>
                <a href={phoneHref} className={secondary}>Call {phone}</a>
              </div>
            </div>
            <figure className="relative mr-1 min-w-0 pt-1 sm:mr-3 sm:mt-1">
              <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 bottom-4 left-2 rounded-[1.7rem] border border-[#b58d46] sm:-right-3 sm:-top-3 sm:bottom-5 sm:left-3" />
              <div className="relative overflow-hidden rounded-[1.55rem] border border-[#d6bf89] bg-[#fff2ee] p-1.5 shadow-[0_24px_50px_-35px_#663e4b]">
                <img src={cover} onError={(event) => { if (event.currentTarget.getAttribute('src') !== heroFallback) event.currentTarget.src = heroFallback; }} alt="Sunlit kitchen with a marble island and brass fixtures" fetchPriority="high" width={1200} height={1400} className="aspect-[4/3] w-full rounded-[1.15rem] object-cover lg:aspect-[5/6]" />
              </div>
              <figcaption className="relative ml-auto mt-2 w-fit rounded-full border border-[#e7d5ab] bg-[#fffafa] px-3 py-1.5 text-xs font-semibold text-[#663e4b] sm:absolute sm:-bottom-3 sm:right-4 sm:mt-0 sm:px-4 sm:py-2">
                Homes · Offices · Rentals
              </figcaption>
            </figure>
            </div>
          </section>

          <aside aria-label="What to expect" className="border-b border-[#eed4cf] bg-[#fcece7]">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-6 text-center font-serif text-base sm:grid-cols-4 sm:px-8 sm:text-lg">
              {['Free quotes', 'Flexible scheduling', 'Supplies included', 'Satisfaction guarantee'].map((label) => (
                <span key={label} className="flex flex-col items-center gap-1"><span aria-hidden="true" className="text-[#9a5168]">✦</span>{label}</span>
              ))}
            </div>
          </aside>

          <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-12 sm:px-8 sm:py-20">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#7d4055]">What we clean</p>
            <h2 id="services-title" className="font-serif text-3xl font-normal sm:text-5xl">A cleaning service for every space</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featureCards.map(([title, detail, image, href]) => (
                <article key={title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#eed4cf] bg-[#fffafa]">
                  <div className="aspect-[4/3] bg-[#f9e4df]"><img src={image} alt="" loading="lazy" width={640} height={480} className="h-full w-full object-cover" /></div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-2xl font-normal">{title}</h3>
                    <p className="mb-5 mt-2 flex-1 leading-relaxed text-[#624b55]">{detail}</p>
                    <Link href={href} className="self-start border-b border-[#b18e50] pb-1 text-sm font-bold" aria-label={'Learn more about ' + title}>Learn more <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
            <aside aria-label="Additional cleaning options" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-[#eed4cf] bg-[#fcece7] px-5 py-4">
              <span className="text-xs font-bold uppercase tracking-[.16em] text-[#7d4055]">Also available</span>
              <span className="text-sm">Weekly, biweekly &amp; monthly cleaning</span>
              <span className="text-sm">Student dorm turnovers</span>
              <span className="text-sm">Ask about oven, fridge &amp; other add-ons</span>
            </aside>
          </section>

          <AboutSection />
          <section aria-labelledby="booking-steps" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#7d4055]">How it works</p>
              <h2 id="booking-steps" className="font-serif text-3xl font-normal sm:text-5xl">Three steps to a cleaner space</h2></div>
              <Link href="/booking" className={secondary}>Start a booking</Link>
            </div>
            <ol className="mt-7 grid gap-4 sm:grid-cols-3">
              {bookingSteps.map(([title, detail], i) => (
                <li key={title} className="rounded-3xl border border-[#eed4cf] bg-[#fff2ee] p-5 sm:p-6">
                  <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#c9aa6c] font-serif text-[#7d4055]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-serif text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#624b55]">{detail}</p>
                </li>
              ))}
            </ol>
          </section>
          <HomepageQuoteCalculator />
          <BeforeAfterGallery />
          <VideoShowcase />
          <TestimonialsSection />

          <section aria-labelledby="areas-title" className="border-y border-[#eed4cf] bg-[#fcece7]">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#7d4055]">Central Alabama</p>
              <h2 id="areas-title" className="font-serif text-3xl font-normal sm:text-5xl">Where we clean</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {cityLinks.map(([label, slug]) => <li key={slug}><Link className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-[#eed4cf] bg-[#fffafa] px-4 text-sm font-bold hover:border-[#b58d46]" href={'/services/' + slug}>{label}<span aria-hidden="true" className="text-[#9a5168]">→</span></Link></li>)}
              </ul>
            </div>
          </section>

          <section aria-labelledby="home-faq-title" className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#7d4055]">Good to know</p>
            <h2 id="home-faq-title" className="font-serif text-3xl sm:text-4xl">Before your first cleaning</h2>
            <Link className="mt-4 inline-block font-bold underline underline-offset-4" href="/faq">See all FAQs</Link></div>
            <div className="divide-y divide-[#eed4cf] border-y border-[#eed4cf]">
              {homepageFaqs.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-serif text-xl [&::-webkit-details-marker]:hidden">
                    {q}<span aria-hidden="true" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d6bf89] text-[#9a5168] group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-[#624b55]">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="border-y border-[#eed4cf] bg-[#f9dfd4] px-5 py-12 text-center text-[#422733] sm:py-16">
            <h2 className="font-serif text-3xl font-normal sm:text-5xl">Ready for a cleaner space?</h2>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/quote" className={primary}>Get a free quote</Link>
              <a href={phoneHref} className={secondary}>Call {phone}</a>
            </div>
          </section>
          <ContactSection />
        </main>
        <Footer />
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ddc28b]/30 bg-[#422733] px-3 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] lg:hidden">
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
            <a href={phoneHref} className={primary}><Phone className="mr-2 h-4 w-4" aria-hidden="true" />Call Now</a>
            <button type="button" onClick={() => setIsMobileBookingOpen(true)} className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#ddc28b] px-2 text-sm font-bold text-white">
              <CalendarCheck className="mr-2 h-4 w-4" aria-hidden="true" />Book Online
            </button>
          </div>
        </div>
        <BookingModal isOpen={isMobileBookingOpen} onClose={() => setIsMobileBookingOpen(false)} />
      </div>
      <ChatWidget />
    </>
  );
}
