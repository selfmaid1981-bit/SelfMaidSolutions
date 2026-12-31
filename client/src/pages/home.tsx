import {
  ArrowRight, Award, Building2, CalendarCheck, CalendarDays, Check,
  House, KeyRound, MessageCircle, Package, Phone, ShieldCheck, Sparkles,
} from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import "./cleaning-home.css";

const kitchen = "/assets/home/home-hero.webp";
const logo = "/assets/logo/self-maid-transparent.png";
const phone = "tel:+13346694824";

// Only add client-approved quotes and matched photos cleared for public use.
// Google Business Profile review excerpts, March 2026.
const reviews = [
  { author: "Karen W.", quote: "The Self-Maid LLC crew is professional, polite, and very efficient." },
  { author: "Yadhi R.", quote: "It’s hard to trust strangers with your personal space, but this team feels like family." },
  { author: "Jack C.", quote: "Our living room is the heart of our home, and now it beats again." },
];
const jobs: { title: string; before: string; after: string }[] = [];

const services = [
  { title: "Residential Cleaning", description: "Weekly, biweekly, or monthly home cleaning.", icon: House, id: "residential" },
  { title: "Deep Cleaning", description: "Extra care for kitchens, baths, and hard-to-reach spots.", icon: Sparkles, id: "deep" },
  { title: "Move-In / Move-Out", description: "A thorough clean for moving day.", icon: Package, id: "moveout" },
  { title: "Commercial & Office", description: "Cleaning for offices and shared workspaces.", icon: Building2, id: "commercial" },
  { title: "Airbnb & Rentals", description: "Turnover cleaning between guest stays.", icon: CalendarDays, id: "airbnb" },
  { title: "Apartment Turnover", description: "Make-ready cleaning for your next tenant.", icon: KeyRound, id: "apartment" },
];

const areas = [
  ["Montgomery", "montgomery-al"], ["Prattville", "prattville-al"], ["Selma", "selma-al"],
  ["Homewood", "homewood-al"], ["Clanton", "clanton-al"], ["Millbrook", "millbrook-al"],
  ["Wetumpka", "wetumpka-al"], ["Pike Road", "pike-road-al"],
];

const reasons = [
  { title: "Licensed, insured & bonded", description: "Professional cleaning for homes, businesses, and rentals.", icon: ShieldCheck },
  { title: "Family-owned since 2009", description: "Serving families and businesses across Central Alabama.", icon: Award },
  { title: "Flexible scheduling", description: "Choose a one-time clean or a recurring schedule that fits.", icon: CalendarCheck },
];

function Brand() {
  return (
    <a className="sm-home-brand" href="/" aria-label="Self-Maid Cleaning Solutions home">
      <img src={logo} alt="" width="680" height="680" />
    </a>
  );
}

export default function Home() {
  return (
    <div className="sm-home">
      <SEOHead
        title="House Cleaning in Central Alabama | Self-Maid Cleaning Solutions"
        description="Family-owned cleaning for homes, offices, and rentals in Montgomery, Prattville, and Central Alabama. Get a quote or request a cleaning."
        canonical="https://selfmaidllc.com/"
        ogImage={`https://selfmaidllc.com${kitchen}`}
      />
      <a className="sm-home-skip" href="#main">Skip to content</a>
      <header className="sm-home-header">
        <div className="sm-home-wrap sm-home-header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#areas">Service Areas</a>
            <a href="/faq">FAQ</a>
            <a href="/about">About</a>
          </nav>
          <a className="sm-home-phone" href={phone}><Phone size={15} aria-hidden="true" /> (334) 669-4824</a>
          <a className="sm-home-button" href="/quote">Get a Quote</a>
        </div>
      </header>
      <main id="main">
        <section className="sm-home-hero" aria-labelledby="sm-home-title">
          <img className="sm-home-hero-photo" src={kitchen} alt="" width="1280" height="854" fetchPriority="high" />
          <div className="sm-home-wrap sm-home-hero-copy">
            <h1 id="sm-home-title">Leave the cleaning to us.</h1>
            <p>Enjoy coming home to a space that feels cared for. Personalized cleaning for homes, businesses and rentals.</p>
            <div className="sm-home-actions">
              <a className="sm-home-button" href="/quote" data-testid="hero-get-quote-btn">
                Get a Free Quote <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="sm-home-book" href="/booking">Request a Booking</a>
            </div>
          </div>
        </section>
        <ul className="sm-home-trust" aria-label="About our cleaning service">
          <li><Check size={16} aria-hidden="true" /> Locally owned</li>
          <li><Check size={16} aria-hidden="true" /> Licensed &amp; insured</li>
          <li><Check size={16} aria-hidden="true" /> One-time &amp; recurring cleaning</li>
        </ul>
        <section className="sm-home-wrap sm-home-section" id="services" aria-labelledby="sm-home-services">
          <p className="sm-home-kicker">Our Cleaning Services</p>
          <h2 id="sm-home-services">Cleaning that fits your life.</h2>
          <ul className="sm-home-services">
            {services.map(({ title, description, icon: Icon, id }) => (
              <li key={id}>
                <a href={`/services#service-${id}`}>
                  <Icon size={29} strokeWidth={1.55} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="sm-home-process" aria-labelledby="sm-home-process-title">
          <div className="sm-home-wrap">
            <h2 id="sm-home-process-title">A little more peace of mind.</h2>
            <div className="sm-home-process-grid">
              <article><MessageCircle aria-hidden="true" size={25}/><h3>Tell us about your space.</h3><p>Share the size, condition and the type of cleaning you need.</p></article>
              <article><CalendarCheck aria-hidden="true" size={25}/><h3>Confirm your service.</h3><p>Review your personalized estimate and available scheduling before booking.</p></article>
              <article><Sparkles aria-hidden="true" size={25}/><h3>Make room for what matters.</h3><p>Cleaning professionals take care of the approved scope, with Self-Maid coordinating your service.</p></article>
            </div>
          </div>
        </section>
        <section className="sm-home-wrap sm-reviews" aria-label="Customer reviews">
          <a href="https://maps.google.com/?cid=926447642589325377" className="sm-rating">
            <span aria-hidden="true">★★★★★</span>
            <strong>5.0 on Google</strong>
            <span>See Self-Maid on Google Maps <ArrowRight size={16} aria-hidden="true" /></span>
          </a>
          <figure className="sm-featured-review">
            <p className="sm-featured-review-label">Commercial client testimonial · <span role="img" aria-label="5 out of 5 stars">★★★★★</span></p>
            <blockquote>“Michelle and her team now handle our commercial cleaning contracts in Alabama, and they didn’t just meet our expectations—they over exceeded them. Every detail is handled with care, and the quality of their work truly stands out. It’s rare to find a cleaning company that delivers this level of consistency, professionalism, and pride in what they do.”</blockquote>
            <figcaption><strong>Red Karpet Kleaning Solutions LLC</strong> · Google review</figcaption>
          </figure>
          <div className="sm-proof">{reviews.map(({quote,author}) =>
            <figure key={author}>
              <blockquote>“{quote}”</blockquote>
              <figcaption><strong>{author}</strong> · Google review</figcaption>
            </figure>)}</div>
        </section>
        {jobs.length > 0 && <section className="sm-home-wrap sm-home-section" aria-labelledby="recent-cleans">
          <h2 id="recent-cleans">Before and after</h2>
          {jobs.map(job => <div className="sm-proof" key={job.title}>
            {(["before","after"] as const).map(stage => <figure key={stage}>
              <img loading="lazy" src={job[stage]} alt={job.title + " " + stage + " cleaning"} />
              <figcaption>{stage === "before" ? "Before" : "After"} · {job.title}</figcaption>
            </figure>)}
          </div>)}
        </section>}
        <section className="sm-home-areas" id="areas" aria-labelledby="sm-home-area">
          <div className="sm-home-wrap">
            <h2 className="sm-home-kicker" id="sm-home-area">Serving Central Alabama.</h2>
            <ul>
              {areas.map(([name, slug]) => <li key={slug}><a href={`/services/${slug}`}>{name}</a></li>)}
            </ul>
          </div>
        </section>
        <section className="sm-home-wrap sm-home-section" aria-labelledby="sm-home-reasons">
          <h2 id="sm-home-reasons">The Self-Maid difference.</h2>
          <ul className="sm-home-reasons">
            {reasons.map(({ title, description, icon: Icon }) => (
              <li key={title}>
                <span><Icon size={20} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </section>
        <section className="sm-home-next" id="contact" aria-labelledby="sm-home-contact">
          <div className="sm-home-wrap">
            <h2 id="sm-home-contact">Your clean starts here.</h2>
            <p>Tell us about your space and we’ll prepare an estimate.</p>
            <div className="sm-home-actions">
              <a className="sm-home-button sm-home-dark" href="/quote">Get a Free Quote</a>
              <a className="sm-home-button sm-home-outline" href={phone}>Call (334) 669-4824</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="sm-home-footer">
        <div className="sm-home-wrap">
          <div>
            <Brand />
            <p>Family-owned since 2009.</p>
            <a className="sm-home-apply" href="/apply-to-clean">Apply to Clean <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
          <nav aria-label="Footer navigation">
            <a href="#services">Services</a><a href="#areas">Service Areas</a>
            <a href="/faq">FAQ</a><a href="/about">About</a><a href="/booking">Request a Booking</a>
          </nav>
          <div><a href={phone}>(334) 669-4824</a><a href="mailto:selfmaidclean@outlook.com">selfmaidclean@outlook.com</a></div>
          <p className="sm-home-copyright">© {new Date().getFullYear()} Self-Maid LLC</p>
        </div>
      </footer>
      <nav className="sm-quick-contact" aria-label="Contact Self-Maid">
        <a href={phone}><Phone size={17} aria-hidden="true" />Call</a>
        <a href="sms:+13346694824"><MessageCircle size={18} aria-hidden="true" />Text</a>
      </nav>
    </div>
  );
}
