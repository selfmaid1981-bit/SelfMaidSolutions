import { SEOHead } from '@/components/ui/seo-head';
import { Navigation } from '@/components/navigation';
import heroFallback from '@assets/89C624EB-3BF3-49AE-BA29-6CA4B6DA0ABB_1773813310714.png';
import { Link } from 'wouter';
import BeforeAfterGallery from '@/components/before-after-gallery';
import { VideoShowcase } from '@/components/video-showcase';
import { HowItWorks } from '@/components/how-it-works';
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

const primary = 'inline-flex min-h-12 items-center justify-center rounded-full bg-[#ddc28b] px-6 py-3 text-sm font-bold text-[#142638] hover:bg-[#e9d5a9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const secondary = 'inline-flex min-h-12 items-center justify-center rounded-full border border-[#817050] px-6 py-3 text-sm font-bold text-[#142638] hover:bg-[#efe6d5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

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
      <div className="min-h-screen bg-[#faf6ef] text-[#142638] pb-20 lg:pb-0">
        <Navigation />
        <main id="main-content">
          <section aria-labelledby="home-title" className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14 lg:py-20">
            <div className="min-w-0">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#775724]">Professional cleaning in Central Alabama</p>
              <h1 id="home-title" className="max-w-[13ch] font-serif text-[clamp(2.55rem,6.5vw,5.35rem)] font-normal leading-[1.02] tracking-tight">
                Your Mess is Our <em>Masterpiece.</em>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#37485a] sm:text-lg">Detail-driven cleaning for homes, offices and rentals. Serving Montgomery, Prattville, Selma, Clanton and the communities in between.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/quote" className={primary}>Get a free quote</Link>
                <a href={phoneHref} className={secondary}>Call {phone}</a>
              </div>
            </div>
            <figure className="min-w-0 overflow-hidden rounded-[1.6rem] border border-[#c9ad72] bg-[#efe6d5] p-1.5">
              <img src={cover} onError={(event) => { if (event.currentTarget.getAttribute('src') !== heroFallback) event.currentTarget.src = heroFallback; }} alt="Sunlit kitchen with a marble island and brass fixtures" fetchPriority="high" width={1200} height={1400} className="aspect-[4/3] w-full rounded-[1.25rem] object-cover lg:aspect-[5/6]" />
            </figure>
          </section>

          <aside aria-label="Cleaning options" className="border-y border-[#d9cda7] bg-[#f1e9dc]">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-2 gap-y-5 px-5 py-6 text-center font-serif text-base sm:grid-cols-4 sm:px-8 sm:text-lg">
              <span>Homes</span><span>Workplaces</span><span>Vacation Rentals</span><span>Move-Ins &amp; Move-Outs</span>
            </div>
          </aside>

          <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-12 sm:px-8 sm:py-20">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#775724]">What we clean</p>
            <h2 id="services-title" className="font-serif text-3xl font-normal sm:text-5xl">A cleaning service for every space</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featureCards.map(([title, detail, image, href]) => (
                <article key={title} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#d9cda7] bg-[#fffdf8]">
                  <div className="aspect-[4/3] bg-[#efe6d5]"><img src={image} alt="" loading="lazy" width={640} height={480} className="h-full w-full object-cover" /></div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-2xl font-normal">{title}</h3>
                    <p className="mb-5 mt-2 flex-1 leading-relaxed text-[#37485a]">{detail}</p>
                    <Link href={href} className="self-start border-b border-[#b18e50] pb-1 text-sm font-bold" aria-label={'Learn more about ' + title}>Learn more <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <AboutSection />
          <HowItWorks />
          <HomepageQuoteCalculator />
          <BeforeAfterGallery />
          <VideoShowcase />
          <TestimonialsSection />

          <section aria-labelledby="areas-title" className="border-y border-[#d9cda7] bg-[#f1e9dc]">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#775724]">Central Alabama</p>
              <h2 id="areas-title" className="font-serif text-3xl font-normal sm:text-5xl">Where we clean</h2>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {cityLinks.map(([label, slug]) => <li key={slug}><Link className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold underline underline-offset-4" href={'/services/' + slug}>{label}</Link></li>)}
              </ul>
              <Link className="mt-5 inline-block font-bold underline underline-offset-4" href="/faq">Frequently asked questions</Link>
            </div>
          </section>

          <section className="bg-[#142638] px-5 py-12 text-center text-[#faf6ef] sm:py-16">
            <h2 className="font-serif text-3xl font-normal sm:text-5xl">Ready for a cleaner space?</h2>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/quote" className={primary}>Get a free quote</Link>
              <a href={phoneHref} className="inline-flex min-h-12 items-center rounded-full border border-[#ddc28b] px-6 text-sm font-bold">Call {phone}</a>
            </div>
          </section>
          <ContactSection />
        </main>
        <Footer />
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ddc28b]/30 bg-[#142638] px-3 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] lg:hidden">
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
