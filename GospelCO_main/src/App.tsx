import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import {
  ArrowUpRight, Menu, X, Globe, Video, Palette, Sparkles, ChevronRight, ChevronLeft
} from "lucide-react";
import { services, waUrl, type Service } from "./data/services";

const START_MESSAGE = "Hi GospelCO, I want to book a strategy call.";
const FINAL_MESSAGE = "Hi GospelCO, let's build a system for my business.";
const ENQUIRY_MESSAGE = "Hi GospelCO, I'd like to make an enquiry.";

function Meta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      const createdMeta = document.createElement("meta");
      createdMeta.name = "description";
      document.head.appendChild(createdMeta);
      meta = createdMeta;
    }
    meta.content = description;
  }, [title, description]);
  return null;
}

function PageMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hash = window.location.hash;
    window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
    const targets = document.querySelectorAll("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header redesigned-header">
    <Link className="brand brand-wordmark" to="/" aria-label="GospelCO home"><img src="/assets/images/logo/logo-white.svg" alt="GospelCO" /></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
      <span>{open ? "Close" : "Menu"}</span>{open ? <X size={18} /> : <Menu size={18} />}
    </button>
    <nav id="main-nav" className={open ? "open" : ""}>
      <a href="/#case-studies" onClick={() => setOpen(false)}>Growth system</a>
      <a href="/#capabilities" onClick={() => setOpen(false)}>Capabilities</a>
      <a href="/#approach" onClick={() => setOpen(false)}>Our approach</a>
      <a className="nav-cta" href={waUrl(START_MESSAGE)}>Book a strategy call <ArrowUpRight size={14} /></a>
    </nav>
  </header>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>;
}

const RETAINERS = [
  {
    id: "video",
    title: "VIDEO PRODUCTION & EDITING RETAINER",
    description: "Monthly video editing and production support for businesses that want consistent content.",
    link: "/services/video-production-editing-retainer"
  },
  {
    id: "growth",
    title: "BUSINESS GROWTH & STRATEGY RETAINER",
    description: "Ongoing business and marketing strategy, priority reviews, recommendations and strategic support.",
    link: "/services/business-growth-strategy-retainer"
  },
  {
    id: "graphics",
    title: "CAROUSEL & GRAPHICS RETAINER",
    description: "Monthly social media carousels, campaign graphics and consistent visual communication.",
    link: "/services/carousel-graphics-retainer"
  },
  {
    id: "custom",
    title: "CUSTOM RETAINER",
    description: "A tailored monthly arrangement for businesses requiring a combination of services or a different scope.",
    link: "#retainer-enquiry"
  }
] as const;

function RetainerSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: reduced ? "auto" : "smooth" });
  };

  const move = (direction: number) => {
    const next = Math.max(0, Math.min(RETAINERS.length - 1, active + direction));
    setActive(next);
    scrollToCard(next);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      const trackLeft = track.getBoundingClientRect().left;
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const nextDistance = Math.abs(card.getBoundingClientRect().left - trackLeft);
        if (nextDistance < distance) {
          distance = nextDistance;
          nearest = index;
        }
      });
      setActive(nearest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return <section className="new-section retainer-selector-section" id="retainers" aria-labelledby="retainers-heading">
    <div className="wrap">
      <div className="new-section-heading" data-reveal>
        <SectionLabel>Monthly partnerships</SectionLabel>
        <h2 id="retainers-heading">More than a <span>one-time project.</span></h2>
        <p>Work with GospelCO consistently through a monthly creative or strategic partnership built around your business priorities.</p>
      </div>
      <div className="retainer-carousel" role="region" aria-label="Retainer options">
        <div className="retainer-carousel-controls">
          <button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Previous retainer"><ChevronLeft size={18}/></button>
          <button type="button" onClick={() => move(1)} disabled={active === RETAINERS.length - 1} aria-label="Next retainer"><ChevronRight size={18}/></button>
        </div>
        <div className="retainer-track" ref={trackRef} tabIndex={0} aria-label="Scrollable retainer cards"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          }}>
          {RETAINERS.map((retainer, index) => <article className="retainer-card" key={retainer.id} aria-label={`${index + 1} of ${RETAINERS.length}: ${retainer.title}`}>
            <span className="retainer-card-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{retainer.title}</h3>
            <p>{retainer.description}</p>
            {retainer.id === "custom"
              ? <a className="text-link" href="#retainer-enquiry">Make an enquiry <ChevronRight size={14}/></a>
              : <Link className="text-link" to={retainer.link}>View retainer <ChevronRight size={14}/></Link>}
          </article>)}
        </div>
        <div className="retainer-pagination" role="tablist" aria-label="Choose retainer card">
          {RETAINERS.map((retainer, index) => <button
            key={retainer.id}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-label={`Show ${retainer.title}`}
            className={active === index ? "active" : ""}
            onClick={() => { setActive(index); scrollToCard(index); }} />)}
        </div>
      </div>
      <RetainerEnquiryForm />
    </div>
  </section>;
}

function RetainerEnquiryForm() {
  const startedAt = useRef(Date.now());
  const [categories, setCategories] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const toggleCategory = (category: string) => {
    setCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") || "").trim(),
      businessName: String(data.get("businessName") || "").trim(),
      email: String(data.get("email") || "").trim(),
      whatsapp: String(data.get("whatsapp") || "").trim(),
      retainerType: String(data.get("retainerType") || "").trim(),
      categories,
      requirements: String(data.get("requirements") || "").trim(),
      deliverables: String(data.get("deliverables") || "").trim(),
      budget: String(data.get("budget") || "").trim(),
      links: String(data.get("links") || "").trim(),
      additional: String(data.get("additional") || "").trim(),
      website: String(data.get("website") || "").trim(),
      elapsedMs: Date.now() - startedAt.current
    };
    try {
      const response = await fetch("/api/retainer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your enquiry could not be sent.");
      setStatus("success");
      form.reset();
      setCategories([]);
      startedAt.current = Date.now();
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "Your enquiry could not be sent.");
    }
  };

  return <div className="retainer-enquiry" id="retainer-enquiry" data-reveal>
    <div className="retainer-enquiry-heading"><SectionLabel>Custom retainer enquiry</SectionLabel><h3>Tell us what your business needs.</h3></div>
    {status === "success" ? <div className="form-success" role="status"><strong>Enquiry sent successfully.</strong><p>We have received your retainer brief and will follow up at the contact details provided.</p></div> :
    <form onSubmit={submit}>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <div className="form-grid">
        <label>Full name *<input name="fullName" type="text" required minLength={2} autoComplete="name"/></label>
        <label>Business name *<input name="businessName" type="text" required minLength={2} autoComplete="organization"/></label>
        <label>Email address *<input name="email" type="email" required autoComplete="email"/></label>
        <label>WhatsApp number with country code *<input name="whatsapp" type="tel" required pattern="^\\+?[0-9][0-9 ()-]{7,20}$" placeholder="+234..." autoComplete="tel"/></label>
        <label>Type of retainer required *<select name="retainerType" required defaultValue=""><option value="" disabled>Select one</option><option>Video production & editing</option><option>Business growth & strategy</option><option>Carousel & graphics</option><option>Custom / combined retainer</option></select></label>
        <label>Monthly budget range *<select name="budget" required defaultValue=""><option value="" disabled>Select a range</option><option>Not yet decided</option><option>₦50,000 - ₦100,000</option><option>₦100,000 - ₦250,000</option><option>₦250,000 - ₦500,000</option><option>₦500,000+</option></select></label>
      </div>
      <fieldset className="category-picker"><legend>Service categories</legend><div>
        {["Business strategy","Marketing strategy","Brand identity","Website","Video production","Social media graphics","Other"].map((category) =>
          <label key={category}><input type="checkbox" checked={categories.includes(category)} onChange={() => toggleCategory(category)}/>{category}</label>)}
      </div></fieldset>
      <div className="form-grid">
        <label className="full-field">Business requirements *<textarea name="requirements" required minLength={20} rows={5} /></label>
        <label className="full-field">Expected monthly deliverables *<textarea name="deliverables" required minLength={10} rows={4} /></label>
        <label className="full-field">Website/social media links<input name="links" type="text" placeholder="https://..." /></label>
        <label className="full-field">Additional information<textarea name="additional" rows={4} /></label>
      </div>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary form-submit" type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending enquiry..." : "Send retainer enquiry"}<ArrowUpRight size={15}/></button>
    </form>}
  </div>;
}

function Home() {
  const growthSystem = [
    { number: "01", label: "CLARIFY", title: "Start with the right question.", body: "Get clear on your offer, audience and priorities before deciding what to make.", path: "/services/brand-strategy", link: "Explore brand strategy" },
    { number: "02", label: "BUILD", title: "Make the brand work harder.", body: "Bring identity and digital touchpoints into a consistent, useful experience.", path: "/services/web-design", link: "Explore web design" },
    { number: "03", label: "SUSTAIN", title: "Create with a clear purpose.", body: "Plan the visual and video content that helps your business show up consistently.", path: "/services/video-editing", link: "Explore content" }
  ];
  return <div className="redesign-site">
    <Meta title="GospelCO | Business Growth, Brand & Digital Strategy" description="GospelCO helps Nigerian businesses grow through business strategy, marketing, brand identity, websites, video production and monthly creative partnerships." />
    <Header />
    <main>
      <section className="new-hero" id="top">
        <div className="wrap new-hero-grid">
          <div className="new-hero-copy" data-reveal>
            <SectionLabel>Growth strategy · Brand · Digital</SectionLabel>
            <h1>Build for business <span>growth.</span></h1>
            <p className="new-hero-lead">GospelCO is your growth partner for strategy, marketing, brand presentation, websites and consistent content. We clarify priorities, build the right systems and sustain the work that moves your business forward.</p>
            <div className="actions"><a className="btn btn-primary" href={waUrl(START_MESSAGE)}>Plan your next move <ArrowUpRight size={16}/></a><a className="btn btn-outline dark-outline" href="#capabilities">Explore capabilities <ChevronRight size={15}/></a></div>
            <p className="new-hero-note"><span className="purple-dot"/> Clear scope. Considered creative. Built around your brief.</p>
          </div>
          <div className="studio-visual" data-reveal>
            <img src="/assets/images/hero/hero-image.webp" alt="" width="736" height="736" loading="eager" />
            <div className="studio-visual-shade" />
            <div className="studio-visual-caption"><span>GOSPELCO / STUDIO</span><span>STRATEGY INTO SYSTEMS</span></div>
            <div className="studio-visual-note"><span>THE WORK</span><strong>Clarity <i>→</i> Identity <i>→</i> Digital</strong></div>
          </div>
        </div>
      </section>

      <section className="brand-trust" aria-label="GospelCO areas of work">
        <div className="wrap brand-trust-inner"><span>Growth strategy</span><i/><span>Marketing</span><i/><span>Brand presentation</span><i/><span>Websites &amp; video</span></div>
      </section>

      <section className="new-section case-section" id="case-studies">
        <div className="wrap"><div className="new-section-heading" data-reveal><SectionLabel>A more useful way to grow</SectionLabel><h2>Good work starts with <span>a connected plan.</span></h2><p>Brand, digital and content decisions work better when they are made with the same business priorities in mind.</p></div>
          <div className="growth-grid">{growthSystem.map((item)=><article className="growth-card" key={item.number} data-reveal>
            <div className="growth-card-top"><span>{item.number}</span><span>{item.label}</span></div><h3>{item.title}</h3><p>{item.body}</p><Link className="text-link" to={item.path}>{item.link} <ChevronRight size={14}/></Link>
          </article>)}</div>
        </div>
      </section>

      <section className="new-section capabilities-section" id="capabilities">
        <div className="wrap"><div className="new-section-heading" data-reveal><SectionLabel>Core capabilities</SectionLabel><h2>The right work for <span>what comes next.</span></h2><p>Choose a focused service or bring us a broader brief. We will confirm the scope, deliverables and next steps before work begins.</p></div>
          <div className="capability-grid">
            <article data-reveal><span className="capability-icon"><Globe size={23}/></span><span className="capability-number">01 / DIGITAL</span><h3>Websites &amp; digital foundations</h3><ul><li>Business websites and landing pages</li><li>Portfolio and service experiences</li><li>Responsive design and agreed integrations</li></ul><div className="capability-actions"><a className="text-link" href={waUrl("Hi GospelCO, I'd like to discuss a website for my business.")}><span className="purple-dot" aria-hidden="true"/>Discuss a website</a><Link className="learn-more" to="/services/web-design">Explore web design <ChevronRight size={13}/></Link></div></article>
            <article data-reveal><span className="capability-icon"><Video size={23}/></span><span className="capability-number">02 / CONTENT</span><h3>Video &amp; content production</h3><ul><li>Short-form video editing</li><li>AI-assisted advert concepts</li><li>Structured monthly content support</li></ul><div className="capability-actions"><a className="text-link" href={waUrl("Hi GospelCO, I'd like to discuss content production for my business.")}><span className="purple-dot" aria-hidden="true"/>Discuss content</a><Link className="learn-more" to="/services/video-editing">Explore content <ChevronRight size={13}/></Link></div></article>
            <article data-reveal><span className="capability-icon"><Palette size={23}/></span><span className="capability-number">03 / IDENTITY</span><h3>Brand identity &amp; design</h3><ul><li>Visual identity and design assets</li><li>Campaign and social graphics</li><li>Music cover art and packaging</li></ul><div className="capability-actions"><a className="text-link" href={waUrl("Hi GospelCO, I'd like to discuss brand identity and design.")}><span className="purple-dot" aria-hidden="true"/>Discuss brand design</a><Link className="learn-more" to="/services/graphic-design">Explore design <ChevronRight size={13}/></Link></div></article>
          </div>
        </div>
      </section>

      <section className="new-section values-section" id="approach"><div className="wrap values-panel" data-reveal><div className="values-symbol"><Sparkles size={34}/></div><div><SectionLabel>Our approach</SectionLabel><h2>Strategy first. <span>Then the right moves.</span></h2><p>We start by understanding your business, audience, priorities and constraints. From there, we shape a clear scope across brand, web or content—without forcing a preset package onto a brief that needs something different.</p><a className="btn btn-primary" href={waUrl("Hi GospelCO, I'd like to discuss the priorities for my business.")}>Let's discuss your goals <ArrowUpRight size={15}/></a></div></div></section>

      <RetainerSection />

      <section className="new-final-cta"><div className="wrap" data-reveal><SectionLabel>Ready for the next stage?</SectionLabel><h2>Bring your next move <span>into focus.</span></h2><p>Tell us about your business, what needs attention and where you want to go next.</p><a className="btn btn-primary" href={waUrl(FINAL_MESSAGE)}>Start a WhatsApp conversation <ArrowUpRight size={16}/></a></div></section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>;
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-top">
    <div className="footer-brand-column"><Link className="brand brand-wordmark footer-brand" to="/"><img src="/assets/images/logo/logo-white.svg" alt="GospelCO" /></Link><p>Visual brand company based in Sango Ota, serving brands nationwide.</p></div>
    <div><strong>Explore</strong><a href="/#capabilities">Capabilities</a><a href="/#case-studies">Growth system</a><a href={waUrl(ENQUIRY_MESSAGE)}>Start a project</a></div>
    <div><strong>Company</strong><a href="/#approach">Our approach</a><a href="/studio-policy.html">Studio policy</a><a href="/content-disclaimer.html">Content disclaimer</a><a href="/credits-ai-disclosure.html">Credits & AI disclosure</a><a href="/privacy-policy.html">Privacy policy</a></div>
    <div><strong>Connect</strong><a href="https://www.instagram.com/gospelco.ng/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.pinterest.com/gospelco_/" target="_blank" rel="noopener noreferrer">Pinterest</a><a href={waUrl(ENQUIRY_MESSAGE)}>WhatsApp</a></div>
  </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} GospelCO. All rights reserved.</span><span>Designed with purpose. Built for business.</span></div></footer>;
}

function FloatingWhatsApp() {
  return <a className="floating-wa" href={waUrl(START_MESSAGE)} aria-label="Start a project on WhatsApp"><span className="float-label">Start a project</span><ArrowUpRight size={16} /></a>;
}

function PageWrap({ children }: { children: ReactNode }) {
  return <div className="redesign-page"><Header />{children}<Footer /><FloatingWhatsApp /></div>;
}

function ServicePage({ service }: { service: Service }) {
  return <>
    <Meta title={`${service.name} | GospelCO`} description={service.intro} />
    <PageWrap>
      <main className="service-page">
        <section className="hero wrap service-hero">
          <div className="hero-copy" data-reveal><nav className="service-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/#capabilities">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></nav><SectionLabel>GospelCO service · {service.number.split("/")[1]?.trim()}</SectionLabel><h1>{service.name} <em>for your brand.</em></h1><p className="lead">{service.intro}</p>
            <div className="actions"><a className="btn btn-primary" href={waUrl(service.needMessage)}>Order via WhatsApp <ArrowUpRight size={14}/></a><a className="btn btn-quiet" href="#pricing">View price <ChevronRight size={14}/></a></div>
            <p className="micro-proof"><span className="purple-dot"/> Scope and deadline confirmed before production.</p>
          </div>
          <div className="service-hero-art" data-reveal><div className="art-glow"/><div className="service-image-frame"><img src={service.image} alt={service.imageAlt} loading="eager"/><span className="image-edge-label">GOSPELCO / {service.number.split("/")[0].trim()}</span></div><div className="art-caption"><span>CREATIVE SERVICE</span><span>BUILT AROUND THE BRIEF</span></div></div>
        </section>
        <section className="section wrap">
          <div className="service-diagnosis-grid" data-reveal>
            <article><SectionLabel>The problem</SectionLabel><h2>What needs <em>attention.</em></h2><p>{service.problem || service.intro}</p></article>
            <article><SectionLabel>The outcome</SectionLabel><h2>What progress should <em>look like.</em></h2><p>{service.outcome || "A clearer scope, a usable result and practical next steps agreed before work begins."}</p></article>
          </div>
        </section>
        <section className="section wrap process service-process"><div data-reveal><SectionLabel>How it works</SectionLabel><h2>Clear process. <em>Better work.</em></h2><p>{service.processDetail}</p></div><div className="steps"><article data-reveal><span>01</span><h3>Diagnose &amp; align</h3><p>We clarify the problem, priorities, audience and expected outcome.</p></article><article data-reveal><span>02</span><h3>Confirm scope</h3><p>We agree the deliverables, responsibilities, timing and any revision limits.</p></article><article data-reveal><span>03</span><h3>Create &amp; review</h3><p>We develop the agreed work and use the confirmed review point for feedback.</p></article><article data-reveal><span>04</span><h3>Deliver &amp; hand off</h3><p>Receive the agreed outputs after approval and the stated payment terms are met.</p></article></div></section>
        <section className="section wrap">
          <div className="section-intro" data-reveal><SectionLabel>Deliverables</SectionLabel><h2>What you <em>get.</em></h2><p>The final scope is confirmed before work begins.</p></div>
          <div className="deliverable-grid">{service.deliverables.map((item, i) => <article key={item} data-reveal><b>{String(i+1).padStart(2,"0")}</b><span className="green-dot" aria-hidden="true"/><p>{item}</p></article>)}</div>
        </section>
        <section className="section service-price-section" id="pricing"><div className="wrap"><div className="section-head" data-reveal><div><SectionLabel>Pricing guide</SectionLabel><h2>Start with <em>{service.priceLabel}.</em></h2></div><p>Starting price shown for guidance. Final price depends on scope and confirmed deliverables.</p></div>
          <div className="price-panel" data-reveal><div><span className="price-eyebrow">{service.name}</span><h3>{service.priceLabel}{service.price > 0 && <small>+ / starting point</small>}</h3><p>{service.priceUnit}. See the agreed quote for exact scope, timing, rights and inclusions.</p><p className="fine-print">Hosting, domains, premium licences and other third-party costs are identified separately unless explicitly included.</p></div><div className="price-actions"><a className="btn btn-primary" href={waUrl(service.orderMessage)}>Discuss this service <ArrowUpRight size={14}/></a></div></div>
        </div></section>
        <section className="section wrap"><div className="section-intro" data-reveal><SectionLabel>Frequently asked</SectionLabel><h2>Before we <em>start.</em></h2></div><div className="faq-list">{service.faqs.map(([question, answer]) => <details key={question} data-reveal><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
        <section className="section wrap other-services">
          <div className="section-head" data-reveal><div><SectionLabel>Keep exploring</SectionLabel><h2>Other <em>services.</em></h2></div><p>Bundled scopes are common. Pick another service, or head back to the full overview on the homepage.</p></div>
          <div className="other-service-grid">{services.filter((s) => s.id !== service.id).map((s) => <Link key={s.id} className="other-service-card" to={s.path}><span className="green-dot" aria-hidden="true"/><span><strong>{s.name}</strong><small>{s.priceLabel} · {s.priceUnit}</small></span><ChevronRight size={15}/></Link>)}</div>
          <div className="capability-actions" style={{marginTop:"22px"}}><Link className="learn-more" to="/">Back to homepage <ChevronRight size={13}/></Link></div>
        </section>
        <section className="final-cta"><div className="wrap" data-reveal><SectionLabel>Start a project</SectionLabel><h2>Let's make this work for <em>your brand.</em></h2><p>Send your brief and we will confirm scope, availability, next steps and the final quote before work begins.</p><div className="actions center-actions"><a className="btn btn-primary" href={waUrl(service.discussMessage)}>Discuss this service <ArrowUpRight size={14}/></a></div></div></section>
      </main>
    </PageWrap>
  </>;
}


function NotFound() {
  return <PageWrap><main className="cart-page wrap"><SectionLabel>Page not found</SectionLabel><h1>Let's get you <em>back on track.</em></h1><p>The page may have moved. Explore the services from the homepage.</p><Link className="btn btn-primary" to="/">Back to GospelCO</Link></main></PageWrap>;
}

export default function App() {
  return <><PageMotion/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/index.html" element={<Home/>}/>
    {services.map((service) => <Route key={service.id} path={service.path} element={<ServicePage service={service}/>}/>)}
    <Route path="/services/video-production-editing-retainer" element={<ServicePage service={services.find((service) => service.id === "video")!}/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></>;
}
