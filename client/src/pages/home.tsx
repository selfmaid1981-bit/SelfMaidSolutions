import { SEOHead } from "@/components/ui/seo-head";
import "./cleaning-home.css";

const services = [
  { title: "Home cleaning", description: "One-time or recurring cleaning for the rooms you use every day.", image: "home-living.webp", href: "/services#service-residential" },
  { title: "Deep cleaning", description: "Extra attention for kitchens, bathrooms, and hard-to-reach spots.", image: "home-deep.webp", href: "/services#service-deep" },
  { title: "Move-in & move-out", description: "A thorough clean for the space you’re leaving or coming home to.", image: "home-move.webp", href: "/services#service-moveout" },
  { title: "Office cleaning", description: "Cleaning for workspaces, restrooms, and shared areas.", image: "home-office.webp", href: "/services#service-commercial" },
  { title: "Short-term rentals", description: "Turnover cleaning between guests for Airbnb and vacation rentals.", image: "home-rental.webp", href: "/airbnb-cleaning" },
];

const areas = [
  ["Montgomery", "montgomery-al"], ["Prattville", "prattville-al"], ["Millbrook", "millbrook-al"],
  ["Wetumpka", "wetumpka-al"], ["Pike Road", "pike-road-al"], ["Selma", "selma-al"],
  ["Clanton", "clanton-al"], ["Homewood", "homewood-al"],
];

const title = "House Cleaning in Central Alabama | Self-Maid Cleaning Solutions";
const description = "Family-owned cleaning for homes, offices, and rentals in Montgomery, Prattville, and Central Alabama. Get a quote or request a cleaning.";

export default function Home() {
  return (
    <div className="sm-home">
      <SEOHead title={title} description={description} canonical="https://selfmaidllc.com/" ogImage="https://selfmaidllc.com/assets/home/cleaner-hero-gold.webp" />
      <a className="sm-home-skip" href="#main">Skip to content</a>
      <header className="sm-home-wrap sm-home-header">
        <a className="sm-home-brand" href="/" aria-label="Self-Maid Cleaning Solutions home">
          <span>Self-Maid</span><small>Cleaning Solutions</small>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a><a href="#areas">Service areas</a><a href="/faq">FAQ</a>
        </nav>
        <a className="sm-home-call" href="tel:+13346694824">(334) 669-4824</a>
        <a className="sm-home-button" href="/quote">Get a quote</a>
      </header>
      <main id="main">
        <section className="sm-home-hero sm-home-wrap" aria-labelledby="sm-home-title">
          <div className="sm-home-hero-copy">
            <div className="sm-home-crest" aria-hidden="true">
              <img src="/assets/home/self-maid-gold-crest.webp" alt="" width="680" height="680" />
              <span className="sm-home-crest-shine" />
            </div>
            <p className="sm-home-kicker">Professional cleaning · Central Alabama</p>
            <h1 id="sm-home-title">Come home<br />{" "}to <em>clean.</em></h1>
            <p>Family-owned cleaning for homes, offices, and rentals in Montgomery, Prattville, and across Central Alabama.</p>
            <div className="sm-home-actions">
              <a className="sm-home-button" href="/quote" data-testid="hero-get-quote-btn">Get a cleaning quote <span aria-hidden="true">→</span></a>
              <a className="sm-home-button sm-home-secondary" href="/booking">Request a booking</a>
            </div>
          </div>
          <img
            className="sm-home-hero-photo"
            src="/assets/home/cleaner-hero-gold.webp"
            srcSet="/assets/home/cleaner-hero-compact.webp 658w, /assets/home/cleaner-hero-gold.webp 1097w"
            sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1400px) 51vw, 690px"
            alt="A Black woman in a charcoal apron wipes a kitchen counter with a cloth."
            width="1097"
            height="1200"
            fetchPriority="high"
          />
        </section>
        <div className="sm-home-trust">
          <ul className="sm-home-wrap">
            <li>Family-owned since 2009</li><li>Licensed, insured &amp; bonded</li><li>One-time &amp; recurring cleaning</li>
          </ul>
        </div>
        <section className="sm-home-wrap sm-home-section" id="services" aria-labelledby="sm-home-services">
          <div className="sm-home-section-head">
            <div><p className="sm-home-kicker">Cleaning services</p><h2 id="sm-home-services">Find the right clean.</h2></div>
            <a href="/services" className="sm-home-text-link">See all services <span aria-hidden="true">→</span></a>
          </div>
          <ul className="sm-home-services">
            {services.map(service => (
              <li key={service.title}>
                <a href={service.href}>
                  <img src={`/assets/home/${service.image}`} alt="" width="540" height="360" loading="lazy" />
                  <div><h3>{service.title} <span aria-hidden="true">↗</span></h3><p>{service.description}</p></div>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="sm-home-areas" id="areas" aria-labelledby="sm-home-area">
          <div className="sm-home-wrap sm-home-area-layout">
            <div><p className="sm-home-kicker">Service areas</p><h2 id="sm-home-area">Based in Central Alabama.</h2><p>Call to check availability for your address or ask us about a nearby community.</p><a href="tel:+13346694824" className="sm-home-text-link">Call (334) 669-4824</a></div>
            <ul>{areas.map(([name, slug]) => <li key={slug}><a href={`/services/${slug}`}>{name} <span aria-hidden="true">↗</span></a></li>)}</ul>
          </div>
        </section>
        <section className="sm-home-wrap sm-home-section sm-home-next" id="contact" aria-labelledby="sm-home-contact">
          <h2 id="sm-home-contact">Let’s get your clean on the calendar.</h2>
          <p>Tell us about your space for a quote, or send a booking request with your preferred date. We’ll confirm availability with you.</p>
          <div className="sm-home-actions">
            <a className="sm-home-button" href="/quote">Get a quote <span aria-hidden="true">→</span></a>
            <a className="sm-home-button sm-home-secondary" href="/booking">Request a booking</a>
          </div>
        </section>
      </main>
      <footer className="sm-home-footer">
        <div className="sm-home-wrap">
          <a className="sm-home-brand" href="/"><span>Self-Maid</span><small>Cleaning Solutions</small></a>
          <div><a href="tel:+13346694824">(334) 669-4824</a><a href="mailto:selfmaidclean@outlook.com">selfmaidclean@outlook.com</a></div>
          <nav aria-label="Footer navigation"><a href="/about">About</a><a href="/faq">FAQ</a><a href="/blog">Blog</a></nav>
          <nav aria-label="Business network"><a href="https://getleadingedge.net/">LeadingEdge ↗</a><a href="https://playhardadvertising.com/">PlayHard ↗</a></nav><p>© {new Date().getFullYear()} Self-Maid LLC</p>
        </div>
      </footer>
    </div>
  );
}
