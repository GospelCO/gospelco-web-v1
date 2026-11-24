export const WHATSAPP_NUMBER = "2349034013236"; // Kept exactly as configured in the supplied source. Replace only when GospelCO confirms the live number.

export interface Service {
  id: string;
  path: string;
  image: string;
  imageAlt: string;
  number: string;
  featured?: boolean;
  name: string;
  short: string;
  intro: string;
  problem?: string;
  outcome?: string;
  price: number;
  priceLabel: string;
  priceUnit: string;
  deliverables: string[];
  processDetail: string;
  cardMessage: string;
  needMessage: string;
  orderMessage: string;
  discussMessage: string;
  faqs: [question: string, answer: string][];
}

export function waUrl(message = "Hi GospelCO, I want to start a project."): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const services: Service[] = [
  {
    id: "flyer",
    path: "/services/graphic-design",
    image: "/assets/images/services/flyer.jpg",
    imageAlt: "GospelCO graphic design and social campaign work",
    number: "01 / DESIGN",
    name: "Flyer & Social Design",
    short: "Clear, premium graphics for promotions, campaigns and everyday social content.",
    intro: "Flyer and social designs that give your offer a clear visual hierarchy across social and print.",
    price: 5000,
    priceLabel: "₦5,000",
    priceUnit: "per design starting point",
    deliverables: ["One designed flyer or social graphic", "Agreed sizes and export-ready files", "Two revision rounds within the approved brief", "Print and social formats as agreed"],
    processDetail: "We confirm the offer, audience, copy, size and deadline before production begins.",
    cardMessage: "Hi GospelCO, I need Flyer & Social Design.",
    needMessage: "Hi GospelCO, I need Quick Flyer & Social Design.",
    orderMessage: "Hi GospelCO, I want to order Quick Flyer & Social Design.",
    discussMessage: "Hi GospelCO, I'd like to discuss Quick Flyer & Social Design.",
    faqs: [
      ["What do I need to send?", "Send the purpose of the design, final text, size or platform, brand assets and any reference material you have rights to use."],
      ["How do revisions work?", "Two revision rounds are included for refinements within the approved brief. A new direction or added deliverable may require a revised quote."],
      ["Can I get print-ready files?", "Yes, where print output is part of the agreed scope. Confirm the print size and printer specifications at kickoff."]
    ]
  },
  {
    id: "music",
    path: "/services/music-cover-art",
    image: "/assets/images/services/branding_services.png",
    imageAlt: "GospelCO cover art and visual design work",
    number: "02 / MUSIC",
    name: "Music Cover Art",
    short: "Release-ready artwork for DJs and emerging artists, with clean platform-friendly exports.",
    intro: "Cover artwork shaped around the artist, sound and release mood—not a generic one-size-fits-all graphic.",
    price: 8000,
    priceLabel: "₦8,000",
    priceUnit: "per cover starting point",
    deliverables: ["Cover artwork for the agreed release", "Platform-ready export sizes", "Two revision rounds within the approved brief", "Final file handoff after payment terms are met"],
    processDetail: "We confirm the artist name, release title, mood, references, required text and target platforms first.",
    cardMessage: "Hi GospelCO, I need Music Cover Art.",
    needMessage: "Hi GospelCO, I need Music Cover Art.",
    orderMessage: "Hi GospelCO, I want to order Music Cover Art.",
    discussMessage: "Hi GospelCO, I'd like to discuss Music Cover Art.",
    faqs: [
      ["Which release platforms can you prepare for?", "We prepare agreed export sizes for the platforms specified in your brief. Tell us where the artwork will be distributed before production."],
      ["Can I request a particular mood?", "Yes. Send visual references and describe the mood, genre and audience. References are for direction; they are not automatically cleared for reuse."],
      ["Are all source files included?", "Editable/source files are included only when stated in the quote or package." ]
    ]
  },
  {
    id: "ai-video",
    path: "/services/ai-video-adverts",
    image: "/assets/images/services/ai.png",
    imageAlt: "AI-assisted video advert concept visual",
    number: "03 / AI VIDEO",
    featured: true,
    name: "AI Video Adverts",
    short: "Turn product information and approved assets into an engaging short-form advert concept.",
    intro: "AI-assisted visual storytelling for businesses that need a more dynamic way to introduce a product or offer.",
    price: 10000,
    priceLabel: "₦10,000",
    priceUnit: "per advert starting point",
    deliverables: ["Script direction based on the approved brief", "AI-assisted visuals and motion where suitable", "Voiceover options and captions as agreed", "Export for the agreed social platforms"],
    processDetail: "We confirm product facts, claims, target audience, assets, tone, aspect ratio and intended placements before production.",
    cardMessage: "Hi GospelCO, I need an AI Video Advert.",
    needMessage: "Hi GospelCO, I need AI Video Advert.",
    orderMessage: "Hi GospelCO, I want to order AI Video Advert.",
    discussMessage: "Hi GospelCO, I'd like to discuss AI Video Advert.",
    faqs: [
      ["Do I need to provide a product photo?", "Provide product photos, logo, offer details and any required brand assets. If the brief needs new visuals, we'll confirm what can be generated and what is included."],
      ["Can AI-generated content guarantee sales or virality?", "No. The service creates an advert asset; performance depends on the offer, audience, distribution, platform and many factors beyond production."],
      ["Will you disclose AI involvement?", "We will identify AI-assisted or synthetic elements where appropriate, follow applicable platform disclosure requirements, and confirm any special disclosure needs in the brief."]
    ]
  },
  {
    id: "video",
    path: "/services/video-editing",
    image: "/assets/images/services/Video_Services.png",
    imageAlt: "Short-form video editing creative preview",
    number: "04 / CONTENT",
    name: "Video Production & Editing Retainer",
    short: "Consistent video editing and production support for brands that need a repeatable content rhythm.",
    intro: "A monthly video partnership focused on the footage, formats and priorities that keep your business visible.",
    problem: "Publishing consistently becomes difficult when raw footage, editing capacity and distribution priorities are not managed together.",
    outcome: "A clearer monthly video plan with agreed production and editing support, timely review windows and an output scope tailored to your business.",
    price: 0,
    priceLabel: "Scope-based starting point",
    priceUnit: "monthly retainer",
    deliverables: ["Monthly video production and editing priorities", "Agreed short-form edit formats", "Review and revision rounds within the agreed scope", "Platform-ready exports", "Clear monthly supply and handoff schedule"],
    processDetail: "We clarify your goals, available footage, publishing channels, monthly priorities and required handoff dates before agreeing a retainer scope.",
    cardMessage: "Hi GospelCO, tell me about your video production retainer.",
    needMessage: "Hi GospelCO, I need a Video Production & Editing Retainer.",
    orderMessage: "Hi GospelCO, I want to discuss a Video Production & Editing Retainer.",
    discussMessage: "Hi GospelCO, I'd like to discuss a Video Production & Editing Retainer.",
    faqs: [
      ["Are graphics included?", "No. Graphics and carousel work are separate scopes and can be combined only under an agreed custom retainer."],
      ["What do I need to supply?", "Supply agreed footage or shot requirements, business details, brand assets and timely feedback."],
      ["Can the monthly quantity change?", "Yes, but changes to quantities, formats or revision scope must be confirmed in a revised monthly agreement."]
    ]
  },
  {
    id: "web",
    path: "/services/web-design",
    image: "/assets/images/services/website_services.png",
    imageAlt: "Website design and development preview",
    number: "05 / WEB",
    name: "Web Design & Development",
    short: "Mobile-first websites that explain your offer, establish credibility and make it easy to enquire.",
    intro: "Purposeful websites for businesses that need a more credible online presence and clearer customer journey.",
    price: 70000,
    priceLabel: "₦70,000",
    priceUnit: "landing-page starting point",
    deliverables: ["Landing page baseline from ₦70,000", "Full business websites from ₦120,000", "Responsive layout and contact pathways", "Basic SEO structure and agreed integrations", "Hosting, domain and third-party licences quoted separately unless included"],
    processDetail: "We confirm pages, content, features, integrations, domain/hosting responsibilities, handover requirements and support scope before development.",
    cardMessage: "Hi GospelCO, I need a website.",
    needMessage: "Hi GospelCO, I need Web Design & Development.",
    orderMessage: "Hi GospelCO, I want to order Web Design & Development.",
    discussMessage: "Hi GospelCO, I'd like to discuss Web Design & Development.",
    faqs: [
      ["Does the price include domain and hosting?", "Not by default. Domain, hosting, paid plugins, third-party services and renewals are itemised or confirmed in the project quote."],
      ["Will the site work on mobile?", "Responsive behaviour is part of the intended build and should be tested across phone, tablet and desktop widths before handoff."],
      ["Is ongoing maintenance included?", "Only for the period and tasks written into the agreed package or contract. Additional maintenance can be scoped separately."]
    ]
  },
  {
    id: "strategy",
    path: "/services/brand-strategy",
    image: "/assets/images/services/motion.jpg",
    imageAlt: "Brand strategy and creative direction preview",
    number: "06 / STRATEGY",
    name: "Growth Priority Session",
    short: "Diagnose the priorities holding your business back and leave with practical next steps.",
    intro: "A focused business diagnosis session for identifying constraints, priorities and the next actions that deserve attention.",
    problem: "Businesses often invest in marketing, design or content without first agreeing which problem is most important or what outcome the work should support.",
    outcome: "A clearer diagnosis, prioritised recommendations and an actionable plan for the next stage of your business.",
    price: 10000,
    priceLabel: "₦10,000",
    priceUnit: "per 30-minute session",
    deliverables: ["30-minute diagnosis and priority session", "Business and marketing constraints identified", "Priority recommendations", "Actionable next steps", "Fee credited toward a qualifying package only if agreed before booking"],
    processDetail: "We review your business description, audience, current marketing, offer and main challenge before the session, then organise the findings into priorities and practical next steps.",
    cardMessage: "Hi GospelCO, I need brand strategy help.",
    needMessage: "Hi GospelCO, I need Brand Strategy Consultation.",
    orderMessage: "Hi GospelCO, I want to order Brand Strategy Consultation.",
    discussMessage: "Hi GospelCO, I'd like to discuss Brand Strategy Consultation.",
    faqs: [
      ["Is this a guaranteed marketing plan?", "It's a focused advisory session to identify priorities and practical next steps, not a guarantee of sales, reach or business growth."],
      ["Can the fee be deducted from a later project?", "Only when the credit is explicitly agreed before booking and recorded in the relevant quote or confirmation."],
      ["What should I bring?", "Bring your business description, audience, examples of current content, goals and the questions you want answered."]
    ]
  },
  {
    id: "growth-retainer",
    path: "/services/business-growth-strategy-retainer",
    image: "/assets/images/services/motion.jpg",
    imageAlt: "Business growth strategy and priority planning",
    number: "07 / GROWTH",
    name: "Business Growth & Strategy Retainer",
    short: "Ongoing business and marketing strategy, priority reviews and practical recommendations.",
    intro: "A monthly strategic partnership for businesses that need consistent diagnosis, prioritisation and accountable next steps.",
    problem: "Growth decisions become reactive when strategy, marketing priorities and business constraints are not reviewed consistently.",
    outcome: "A recurring decision-making rhythm with priorities, recommendations and agreed strategic actions tied to the realities of your business.",
    price: 0,
    priceLabel: "Scope-based starting point",
    priceUnit: "monthly retainer",
    deliverables: ["Monthly priority and performance review", "Business and marketing recommendations", "Strategic action list", "Focus calls or check-ins within the agreed scope", "Clear monthly priorities"],
    processDetail: "We establish the business context, commercial priorities and decision areas, then agree a monthly review rhythm and reporting scope.",
    cardMessage: "Hi GospelCO, tell me about the Business Growth & Strategy Retainer.",
    needMessage: "Hi GospelCO, I need a Business Growth & Strategy Retainer.",
    orderMessage: "Hi GospelCO, I want to discuss a Business Growth & Strategy Retainer.",
    discussMessage: "Hi GospelCO, I'd like to discuss a Business Growth & Strategy Retainer.",
    faqs: [
      ["Does this guarantee business growth?", "No. The retainer provides structured strategy and recommendations; outcomes depend on implementation, market conditions and other business factors."],
      ["Is this different from the Growth Priority Session?", "Yes. The session diagnoses priorities in one focused conversation. The retainer adds ongoing reviews, recommendations and strategic support over time."],
      ["What is included each month?", "The exact review cadence, meetings and deliverables are confirmed in the monthly agreement."]
    ]
  },
  {
    id: "carousel-retainer",
    path: "/services/carousel-graphics-retainer",
    image: "/assets/images/services/flyer.jpg",
    imageAlt: "Monthly carousel and campaign graphics",
    number: "08 / GRAPHICS",
    name: "Carousel & Graphics Retainer",
    short: "Monthly social media carousels and campaign graphics with consistent visual communication.",
    intro: "A recurring design partnership for brands that need a dependable supply of clear, on-brand social and campaign visuals.",
    problem: "Content teams lose consistency when graphic requests, deadlines and brand rules are handled without a stable monthly system.",
    outcome: "A predictable monthly graphics workflow that keeps campaigns and social communication visually coherent.",
    price: 0,
    priceLabel: "Scope-based starting point",
    priceUnit: "monthly retainer",
    deliverables: ["Monthly carousel and campaign graphics scope", "Agreed formats and platform sizes", "Brand-consistent visual hierarchy", "Review and revision rounds within the agreement", "Organised final export handoff"],
    processDetail: "We confirm the monthly content themes, copy availability, campaign priorities, formats and turnaround schedule before design begins.",
    cardMessage: "Hi GospelCO, tell me about the Carousel & Graphics Retainer.",
    needMessage: "Hi GospelCO, I need a Carousel & Graphics Retainer.",
    orderMessage: "Hi GospelCO, I want to discuss a Carousel & Graphics Retainer.",
    discussMessage: "Hi GospelCO, I'd like to discuss a Carousel & Graphics Retainer.",
    faqs: [
      ["Are video edits included?", "No. Video production and editing is a separate retainer or custom scope."],
      ["Can I change the monthly deliverable mix?", "Yes, where the change is agreed before the monthly work begins."],
      ["Do you create the copy too?", "Copy support is included only when stated in the agreed scope."]
    ]
  },
  {
    id: "brand-presentation",
    path: "/services/brand-identity-business-presentation",
    image: "/assets/images/services/branding_services.png",
    imageAlt: "Brand identity and business presentation design",
    number: "09 / IDENTITY",
    name: "Brand Identity & Business Presentation",
    short: "Build a coherent brand identity and present the business clearly across core touchpoints.",
    intro: "Brand identity and presentation support for businesses that need clearer recognition and more credible communication.",
    problem: "Inconsistent identity and presentation make a capable business appear less clear, credible or established than it is.",
    outcome: "A more coherent visual identity and a practical set of assets for presenting the business consistently.",
    price: 0,
    priceLabel: "Scope-based starting point",
    priceUnit: "project quote",
    deliverables: ["Brand and presentation discovery", "Identity direction and agreed visual assets", "Business presentation materials within scope", "Export-ready files", "Usage guidance for agreed assets"],
    processDetail: "We define the business positioning, audience, existing brand reality and required touchpoints before confirming the identity and presentation scope.",
    cardMessage: "Hi GospelCO, tell me about Brand Identity & Business Presentation.",
    needMessage: "Hi GospelCO, I need Brand Identity & Business Presentation.",
    orderMessage: "Hi GospelCO, I want to discuss Brand Identity & Business Presentation.",
    discussMessage: "Hi GospelCO, I'd like to discuss Brand Identity & Business Presentation.",
    faqs: [
      ["What is included?", "The precise identity and presentation deliverables are confirmed in the quote."],
      ["Is a full identity package always required?", "No. Scope is based on the business problem and the touchpoints that need improvement."],
      ["Are third-party licences included?", "Only if explicitly stated in the quote. Premium fonts, stock assets and other third-party costs are identified separately."]
    ]
  }
];

export const getServiceByPath = (path: string): Service | undefined =>
  services.find((service) => service.path === path);
