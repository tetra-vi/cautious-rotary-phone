import { asset } from "./lib/asset";
// Single source of truth for site copy. Sourced from the original tetravi.com
// content and reframed AI-first.

export const contact = {
  email: "hello@tetravi.com",
  phone: "+94 70 519 9179",
  phoneHref: "tel:+94705199179",
  whatsapp: "https://wa.me/94705199179",
  linkedin: "https://lk.linkedin.com/company/tetra-vi",
  facebook: "https://www.facebook.com/Helototetra/",
};

export const nav = [
  { label: "Services", to: "/services" },
  { label: "Agent Lab", to: "/#lab" },
  { label: "Method", to: "/#method" },
  { label: "Work", to: "/#work" },
  { label: "Insights", to: "/insights" },
];

// TODO(verify): confirm these figures before launch.
export const heroStats = [
  { value: 30, suffix: "+", label: "Clients served" },
  { value: 6, suffix: "", label: "Disciplines, one team" },
  { value: 24, suffix: "/7", label: "Agents that never sleep" },
];

export type ClientLogo = { name: string; logo: string; tone?: boolean };

/** Logos cut out from the old site's client strip. tone = keep greyscale detail instead of a flat silhouette. */
export const clients: ClientLogo[] = [
  { name: "Ezy Sim", logo: "ezy-sim" },
  { name: "Royal Xpose", logo: "royal-xpose" },
  { name: "Ignite Sports Club", logo: "ignite-sports-club" },
  { name: "WedsBook", logo: "wedsbook" },
  { name: "Delft Village Stay", logo: "delft-village-stay" },
  { name: "Wraps in 6ix", logo: "wraps-in-6ix", tone: true },
  { name: "Mankatha", logo: "mankatha" },
  { name: "PT HVAC Solutions", logo: "pt-hvac" },
  { name: "Vanni Cashew", logo: "vanni-cashew" },
  { name: "Nithiya's Active Queens", logo: "naq", tone: true },
  { name: "Vijeay", logo: "vijeay" },
];

export type Accent = "cyan" | "teal" | "green" | "blue";

export const capabilities: {
  id: string; title: string; text: string; accent: Accent; icon: string; to: string; featured?: boolean;
}[] = [
  {
    id: "agents", to: "/services/ai-agents-automation", featured: true, accent: "green", icon: "agent",
    title: "AI Agents & Intelligent Automation",
    text: "Agents that don't just chat. They reason, use your tools and take action: qualifying leads, resolving support tickets, updating your CRM and running workflows end to end, with a human in the loop where it matters.",
  },
  {
    id: "ml", to: "/services/ai-machine-learning", accent: "cyan", icon: "model",
    title: "Custom ML Models",
    text: "Bespoke machine learning models that analyse complex data, predict trends and sharpen business decisions.",
  },
  {
    id: "nlp", to: "/services/ai-machine-learning", accent: "teal", icon: "chat",
    title: "NLP, Chatbots & Assistants",
    text: "Virtual assistants, voice recognition and sentiment analysis that give customers instant, accurate, personal answers.",
  },
  {
    id: "cv", to: "/services/ai-machine-learning", accent: "blue", icon: "eye",
    title: "Computer Vision",
    text: "Face recognition, object detection and image classification for security, healthcare and retail.",
  },
  {
    id: "predict", to: "/services/data-analytics-business-intelligence", accent: "cyan", icon: "chart",
    title: "Predictive Analytics & BI",
    text: "Turn raw data into forecasts, anomaly alerts and dashboards that leadership actually uses.",
  },
  {
    id: "rec", to: "/services/ai-machine-learning", accent: "teal", icon: "shield",
    title: "Recommendations & AI Security",
    text: "Personalised recommendation engines, plus fraud detection and real-time threat monitoring.",
  },
];

export const method: { n: string; title: string; text: string; accent: Accent }[] = [
  { n: "01", title: "Discover", accent: "teal", text: "We map your workflows and find where AI creates measurable value, not hype." },
  { n: "02", title: "Data", accent: "cyan", text: "We audit, clean and connect your data so models learn from signal, not noise." },
  { n: "03", title: "Build", accent: "green", text: "We prototype fast, evaluate rigorously and ship models and agents into production." },
  { n: "04", title: "Evolve", accent: "blue", text: "We monitor, retrain and expand, so your AI gets sharper as your business grows." },
];

export type SimStep = { role: "INPUT" | "AGENT" | "ACTION"; text: string; note?: string };
export const scenarios: {
  id: string; title: string; sub: string; steps: SimStep[]; result: { value: string; label: string };
}[] = [
  {
    id: "support", title: "Customer Support Agent", sub: "Resolves tickets across chat, email & WhatsApp",
    steps: [
      { role: "INPUT", text: "\"My order #4821 hasn't arrived, can I get an update?\"", note: "WhatsApp · 09:41" },
      { role: "AGENT", text: "Identified intent: order status. Pulled shipment data from the store API.", note: "confidence 0.97" },
      { role: "ACTION", text: "Replied with live tracking link and delivery ETA. Ticket auto-closed.", note: "resolved in 6s" },
    ],
    result: { value: "6 sec", label: "average first response" },
  },
  {
    id: "leads", title: "Lead Qualification", sub: "Scores, enriches and routes every inbound lead",
    steps: [
      { role: "INPUT", text: "New website enquiry: \"Need a booking platform for 12 hotels.\"", note: "web form" },
      { role: "AGENT", text: "Enriched company profile, scored fit 92/100, drafted a tailored reply.", note: "ICP match" },
      { role: "ACTION", text: "Created CRM deal, booked a discovery call on the sales calendar.", note: "Slack alert sent" },
    ],
    result: { value: "92/100", label: "lead score, routed instantly" },
  },
  {
    id: "docs", title: "Document Intelligence", sub: "Reads invoices, contracts and forms for you",
    steps: [
      { role: "INPUT", text: "38 supplier invoices uploaded (PDF and scans).", note: "batch upload" },
      { role: "AGENT", text: "Extracted vendor, totals and tax; flagged 2 duplicates and 1 mismatch.", note: "OCR + LLM" },
      { role: "ACTION", text: "Posted 35 entries to accounting; queued 3 for human review.", note: "audit trail saved" },
    ],
    result: { value: "38 docs", label: "processed in under a minute" },
  },
  {
    id: "forecast", title: "Demand Forecasting", sub: "Predicts what sells, when and where",
    steps: [
      { role: "INPUT", text: "24 months of sales, seasonality and promo calendar.", note: "data warehouse" },
      { role: "AGENT", text: "Trained gradient-boosted model; detected Q4 surge in 3 categories.", note: "MAPE 7.8%" },
      { role: "ACTION", text: "Pushed reorder recommendations to inventory dashboard.", note: "weekly refresh" },
    ],
    result: { value: "7.8%", label: "forecast error (MAPE)" },
  },
];

export const studio = [
  { title: "UI/UX Design", to: "/services/ui-ux-design", text: "Interfaces designed for AI-powered products: clear, human and conversion-ready.", icon: "pen" },
  { title: "Growth & AI-SEO", to: "/services/seo-digital-marketing", text: "Search, content and campaigns built for both Google and AI answer engines.", icon: "trend" },
  { title: "Mobile Apps", to: "/services/mobile-application-development", text: "Cross-platform apps with intelligence built in, focused on performance and scale.", icon: "phone" },
  { title: "Web Platforms", to: "/services/web-development", text: "Fast, responsive websites and web apps, the front door to your AI.", icon: "code" },
];

export const work = [
  { slug: "wedsbook", title: "WedsBook", tag: "Platform", img: asset("/assets/work/wedsbook.png") },
  { slug: "ezy-sim", title: "Ezy Sim", tag: "Telecom", img: asset("/assets/work/ezy-sim.png") },
  { slug: "ignite-sports-club", title: "Ignite Sports Club", tag: "Sports · Canada", img: asset("/assets/work/ignite-sports-club.png") },
  { slug: "royal-xpose", title: "Royal Xpose", tag: "Brand", img: asset("/assets/work/royal-xpose.png") },
  { slug: "delft-village-stay", title: "Delft Village Stay", tag: "Hospitality", img: asset("/assets/work/delft-village-stay.png") },
  { slug: "nature-wins", title: "Nature Wins", tag: "E-commerce", img: asset("/assets/work/nature-wins.png") },
];


export const testimonials = [
  {
    quote: "Working with Tetravi has been an absolute game-changer. Their attention to detail and innovative approach helped bring our vision to life.",
    name: "A. Vithushan", role: "Founder, Delftjks Pvt Limited",
  },
  {
    quote: "Tetravi exceeded all our expectations! The team's dedication and professionalism made our site not just functional but visually stunning.",
    name: "Chandrika Rajalingam", role: "Owner, Ignite Sports Club",
  },
  {
    quote: "Tetravi's expertise brought our ideas to reality with precision and creativity. The seamless experience has made us lifelong clients.",
    name: "S. Sopithan", role: "Co-Founder, Royal Xpose",
  },
];
