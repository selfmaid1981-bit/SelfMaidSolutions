import "./cleaning-public.css";

export function CleaningHeader() {
  return (
    <header className="cleaning-public-header">
      <div className="cleaning-public-wrap">
        <a className="cleaning-wordmark" href="/">Self-Maid<small>Cleaning Solutions</small></a>
        <nav aria-label="Main navigation"><a href="/services">Services</a><a href="/#areas">Service areas</a><a href="/about">About</a><a href="/faq">FAQ</a></nav>
        <a className="cleaning-call" href="tel:+13346694824">(334) 669-4824</a>
        <a className="cleaning-primary" href="/quote">Get a quote</a>
      </div>
    </header>
  );
}

export function CleaningFooter() {
  return (
    <footer className="cleaning-public-footer">
      <div className="cleaning-public-wrap">
        <div><a className="cleaning-wordmark" href="/">Self-Maid<small>Cleaning Solutions</small></a><p>Family-owned cleaning in Central Alabama.</p></div>
        <nav aria-label="Customer links"><a href="/booking">Request a booking</a><a href="/services">Cleaning services</a><a href="/blog">Blog</a></nav>
        <nav aria-label="Business network"><a href="https://getleadingedge.net/">LeadingEdge ↗</a><a href="https://playhardadvertising.com/">PlayHard Advertising ↗</a></nav>
        <div><a href="tel:+13346694824">(334) 669-4824</a><a href="mailto:selfmaidclean@outlook.com">selfmaidclean@outlook.com</a></div>
      </div>
    </footer>
  );
}
