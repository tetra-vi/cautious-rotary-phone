import type { Accent } from "./content";

export type Service = {
  slug: string;
  group: "ai" | "studio";
  title: string;
  short: string;
  accent: Accent;
  icon: string;
  hero: { eyebrow: string; title: string; highlight: string; lead: string };
  offerings: { title: string; text: string }[];
  useCases: { label: string; text: string }[];
  deliverables: string[];
  stack: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  /* ============================ AI SOLUTIONS ============================ */
  {
    slug: "ai-agents-automation",
    group: "ai",
    title: "AI Agents & Automation",
    short: "Agents that reason, use your tools and take action, running workflows end to end.",
    accent: "green",
    icon: "agent",
    hero: {
      eyebrow: "Flagship · AI Agents",
      title: "Agents that don't just talk.",
      highlight: "They get work done.",
      lead:
        "We design and deploy AI agents that plan, call your tools and APIs, and complete multi-step work: qualifying leads, resolving tickets, processing documents and keeping your systems in sync. Every agent has guardrails, audit trails and a human in the loop where it matters.",
    },
    offerings: [
      { title: "Customer Support Agents", text: "Resolve common requests across chat, email and WhatsApp using your order, booking and account data, and escalate cleanly to humans." },
      { title: "Sales & Lead Agents", text: "Qualify, enrich and score every inbound lead, draft personalised replies, and book meetings straight into your CRM and calendar." },
      { title: "Document Intelligence", text: "Read invoices, contracts, forms and IDs; extract structured data, flag anomalies and post results into your systems." },
      { title: "Workflow Automation", text: "Connect the tools you already use (CRM, ERP, sheets, email, Slack) into automated workflows triggered by events, not people." },
      { title: "Internal Knowledge Assistants", text: "Answer staff questions from your policies, wikis and files, with citations, using retrieval-augmented generation (RAG)." },
      { title: "Multi-Agent Systems", text: "Teams of specialised agents that research, plan, execute and review, orchestrated for complex, long-running tasks." },
    ],
    useCases: [
      { label: "E-commerce", text: "Order tracking, returns and product questions answered instantly, 24/7." },
      { label: "Hospitality", text: "Booking enquiries, availability checks and guest messaging handled automatically." },
      { label: "Professional services", text: "Intake forms, document review and client updates without manual admin." },
      { label: "Finance & ops", text: "Invoice processing, reconciliation and reporting with full audit trails." },
    ],
    deliverables: ["Agent design & guardrails", "Tool & API integrations", "Evaluation test suite", "Monitoring dashboard", "Human-handoff flows", "Team training & docs"],
    stack: ["Claude", "OpenAI", "Gemini", "LangGraph", "MCP", "n8n", "Python", "Node.js", "Vector DBs"],
    faqs: [
      { q: "How is an agent different from a chatbot?", a: "A chatbot answers questions. An agent can plan steps, use tools (your CRM, inbox, database) and complete tasks, then report back. It's the difference between telling a customer to check the FAQ and actually tracking their parcel." },
      { q: "Is it safe to let AI take actions?", a: "We scope every agent's permissions tightly, add approval steps for sensitive actions, log every decision, and test against real scenarios before launch. You stay in control." },
      { q: "How long does a first agent take?", a: "A focused first agent, such as support or lead qualification, typically goes from discovery to pilot in a few weeks, then expands as it proves value." },
    ],
    related: ["ai-machine-learning", "data-analytics-business-intelligence"],
  },
  {
    slug: "ai-machine-learning",
    group: "ai",
    title: "AI & Machine Learning",
    short: "Custom ML models, NLP, computer vision and recommendation systems, built for production.",
    accent: "cyan",
    icon: "model",
    hero: {
      eyebrow: "AI & Machine Learning",
      title: "Custom models that",
      highlight: "learn your business.",
      lead:
        "We harness AI and machine learning to drive innovation, enhance automation and deliver data-driven insight, from bespoke predictive models to language, vision and recommendation systems running reliably in production.",
    },
    offerings: [
      { title: "Machine Learning Model Development", text: "Custom ML models that analyse complex data, predict trends and improve business decision-making." },
      { title: "Natural Language Processing (NLP)", text: "Chatbots, virtual assistants, voice recognition and sentiment analysis that understand your customers." },
      { title: "Computer Vision & Image Processing", text: "Face recognition, object detection and image classification for security, healthcare and retail." },
      { title: "Predictive Analytics", text: "Forecast demand, detect anomalies and optimise strategy with models trained on your own data." },
      { title: "Recommendation Systems", text: "Personalised recommendations that lift engagement in e-commerce, entertainment and content platforms." },
      { title: "AI for Cybersecurity", text: "Fraud detection, anomaly detection and real-time threat monitoring to protect your business." },
    ],
    useCases: [
      { label: "Retail", text: "Demand forecasting and product recommendations that reduce stock-outs." },
      { label: "Healthcare", text: "Image classification and predictive health monitoring from sensor and wearable data." },
      { label: "Fintech", text: "Fraud scoring and transaction anomaly detection in real time." },
      { label: "Media", text: "Content tagging, search and personalised feeds." },
    ],
    deliverables: ["Data audit & feasibility", "Trained & evaluated models", "Model API / integration", "MLOps pipeline", "Performance reports", "Retraining plan"],
    stack: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "OpenCV", "LLM fine-tuning", "AWS / GCP / Azure"],
    faqs: [
      { q: "Do we need a lot of data to start?", a: "Not always. We start with a data audit. Some problems are solved with pre-trained or foundation models plus a small amount of your data; others need more. We'll tell you honestly which yours is." },
      { q: "Should we use an LLM or a custom model?", a: "It depends on the task. LLMs excel at language and reasoning; classic ML is often cheaper, faster and more accurate for structured prediction. We frequently combine both." },
      { q: "Who owns the model?", a: "You do. Models, code and data pipelines we build for you are yours." },
    ],
    related: ["ai-agents-automation", "data-analytics-business-intelligence"],
  },
  {
    slug: "data-analytics-business-intelligence",
    group: "ai",
    title: "Data Analytics & BI",
    short: "Turn raw data into dashboards, forecasts and decisions your leadership actually uses.",
    accent: "teal",
    icon: "chart",
    hero: {
      eyebrow: "Data Analytics & Business Intelligence",
      title: "From raw data to",
      highlight: "real-time decisions.",
      lead:
        "We transform raw data into actionable insight through advanced analytics and business intelligence, building the pipelines, warehouses and dashboards that make AI possible and keep your whole team aligned on the numbers.",
    },
    offerings: [
      { title: "Data Analytics & Big Data", text: "Analyse large datasets at scale to uncover patterns and drive better decisions." },
      { title: "BI Dashboards & Visualisation", text: "Interactive dashboards and reports in Power BI, Tableau and Looker Studio with real-time KPIs." },
      { title: "Predictive & AI-Driven Insights", text: "Machine learning that forecasts trends, detects patterns and gives you a competitive edge." },
      { title: "Data Warehousing & ETL", text: "Secure, scalable pipelines that collect, clean and store your data in one trusted place." },
      { title: "Customer & Market Analytics", text: "A 360° view of customers to improve retention and sharpen marketing strategy." },
      { title: "Financial Analytics & Risk", text: "Risk analysis, fraud detection and revenue forecasting to optimise financial performance." },
    ],
    useCases: [
      { label: "Leadership", text: "One live dashboard for sales, ops and finance KPIs." },
      { label: "Marketing", text: "Attribution, cohort and churn analysis across channels." },
      { label: "Operations", text: "Real-time monitoring of performance and user behaviour." },
      { label: "Finance", text: "Cash-flow forecasting and anomaly alerts." },
    ],
    deliverables: ["Data source audit", "ETL / ELT pipelines", "Cloud data warehouse", "Custom BI dashboards", "KPI definitions", "Forecasting models"],
    stack: ["SQL", "Python", "Power BI", "Tableau", "Looker Studio", "BigQuery", "Snowflake", "dbt"],
    faqs: [
      { q: "Our data is spread across many tools. Is that a problem?", a: "That's the most common starting point. We connect your sources into one warehouse so every report uses the same, trusted numbers." },
      { q: "Can dashboards update in real time?", a: "Yes. Depending on your sources, we can build near real-time monitoring for sales, operations and user behaviour." },
      { q: "How does this relate to AI?", a: "Clean, connected data is the foundation of every good AI system. BI work often becomes the launch pad for forecasting models and agents." },
    ],
    related: ["ai-machine-learning", "ai-agents-automation"],
  },

  /* ============================ DIGITAL STUDIO ============================ */
  {
    slug: "ui-ux-design",
    group: "studio",
    title: "UI/UX Design",
    short: "Interfaces for AI-powered products: clear, human and conversion-ready.",
    accent: "cyan",
    icon: "pen",
    hero: {
      eyebrow: "Studio · UI/UX Design",
      title: "Design that makes",
      highlight: "intelligence feel human.",
      lead:
        "We create visually striking, intuitive digital experiences that engage users and drive conversions, with special focus on making AI features understandable, trustworthy and delightful to use.",
    },
    offerings: [
      { title: "User Research & UX Strategy", text: "User research, competitor analysis and behaviour studies to shape a seamless experience." },
      { title: "Wireframing & Prototyping", text: "Interactive prototypes and high-fidelity mockups that validate ideas before development." },
      { title: "AI Product & Conversational UX", text: "Chat interfaces, agent dashboards and AI features designed for clarity and trust." },
      { title: "Responsive Web & Mobile UI", text: "Device-responsive interfaces for websites, mobile apps and web applications." },
      { title: "Design Systems & Branding", text: "Typography, iconography, colour and components that keep your brand consistent everywhere." },
      { title: "Usability Testing & CRO", text: "Usability and A/B testing that reduce bounce rates and lift conversions." },
    ],
    useCases: [
      { label: "SaaS", text: "Dashboards and onboarding flows that users understand fast." },
      { label: "AI products", text: "Agent consoles and chat UIs that build trust." },
      { label: "E-commerce", text: "Product pages and checkouts optimised to convert." },
    ],
    deliverables: ["User research report", "Wireframes & flows", "Hi-fi prototypes", "Design system", "Usability test results", "Dev-ready handoff"],
    stack: ["Figma", "FigJam", "Framer", "Maze", "Hotjar"],
    faqs: [
      { q: "Do you only design, or also build?", a: "Both. Our design and engineering teams work together, so designs ship exactly as intended." },
      { q: "Can you redesign an existing product?", a: "Yes. We start with an audit of your current UX and data, then prioritise the changes with the biggest impact." },
    ],
    related: ["web-development", "mobile-application-development"],
  },
  {
    slug: "seo-digital-marketing",
    group: "studio",
    title: "Growth & AI-SEO",
    short: "Search, content and campaigns built for both Google and AI answer engines.",
    accent: "teal",
    icon: "trend",
    hero: {
      eyebrow: "Studio · SEO & Digital Marketing",
      title: "Be found on Google",
      highlight: "and in AI answers.",
      lead:
        "We help businesses boost visibility, attract the right audience and drive conversions, combining classic SEO and paid campaigns with AI-powered content, segmentation and optimisation for AI search engines.",
    },
    offerings: [
      { title: "SEO & AI Search Optimisation", text: "On-page, off-page and technical SEO, plus structured content that AI assistants can cite." },
      { title: "Pay-Per-Click Advertising", text: "Targeted Google, Meta and LinkedIn Ads built to maximise ROI." },
      { title: "Social Media Marketing", text: "Strategic campaigns on Facebook, Instagram, LinkedIn and TikTok." },
      { title: "Content Marketing", text: "SEO-optimised blogs, site content and copy that build authority." },
      { title: "Email Marketing & Automation", text: "Personalised campaigns and automated flows with AI-powered segmentation." },
      { title: "Local SEO & Google Business", text: "Optimised Google Business Profiles, local citations and geo-targeted SEO." },
    ],
    useCases: [
      { label: "Local business", text: "Rank in local search and Maps for high-intent customers." },
      { label: "E-commerce", text: "Marketplace and product optimisation that drives sales." },
      { label: "B2B", text: "Content and LinkedIn campaigns that generate qualified leads." },
    ],
    deliverables: ["SEO audit", "Keyword & topic strategy", "Content calendar", "Campaign setup", "CRO experiments", "Monthly reporting"],
    stack: ["Google Search Console", "GA4", "Ahrefs", "Semrush", "Google Ads", "Meta Ads"],
    faqs: [
      { q: "What is AI search optimisation?", a: "People increasingly ask ChatGPT, Gemini and Perplexity instead of Googling. We structure your content and authority so these assistants understand and recommend your business." },
      { q: "How soon will we see results?", a: "Paid campaigns can drive traffic within days. Organic SEO compounds over months. We report progress transparently every month." },
    ],
    related: ["ui-ux-design", "web-development"],
  },
  {
    slug: "mobile-application-development",
    group: "studio",
    title: "Mobile Apps",
    short: "Cross-platform apps with intelligence built in, focused on performance and scale.",
    accent: "blue",
    icon: "phone",
    hero: {
      eyebrow: "Studio · Mobile App Development",
      title: "Apps your customers",
      highlight: "actually keep.",
      lead:
        "We design and develop powerful, feature-rich mobile apps tailored to your business, with AI features like smart recommendations, assistants and on-device intelligence built in from day one.",
    },
    offerings: [
      { title: "Cross-Platform Apps", text: "Flutter and React Native apps that reach iOS and Android while reducing time and cost." },
      { title: "Native iOS & Android", text: "High-performance native apps in Swift and Kotlin for the best possible experience." },
      { title: "AI-Powered Features", text: "In-app assistants, personalised recommendations, image recognition and smart search." },
      { title: "Enterprise & Business Apps", text: "Apps that streamline operations, automation and employee engagement." },
      { title: "E-Commerce & M-Commerce", text: "Secure payments, user-friendly UI and AI-powered recommendations that drive sales." },
      { title: "APIs, QA & Maintenance", text: "Robust backends, rigorous testing and ongoing updates to keep your app running smoothly." },
    ],
    useCases: [
      { label: "Retail", text: "Shopping apps with personalised recommendations." },
      { label: "Services", text: "Booking and scheduling apps with smart reminders." },
      { label: "Enterprise", text: "Field-team apps with offline sync and AI assistance." },
    ],
    deliverables: ["Product roadmap", "UI/UX design", "iOS & Android builds", "Backend & APIs", "App store launch", "Maintenance plan"],
    stack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js"],
    faqs: [
      { q: "Native or cross-platform?", a: "Cross-platform suits most businesses and saves cost. We recommend native when you need maximum performance or deep device features." },
      { q: "Do you publish to the app stores?", a: "Yes. We handle App Store and Google Play submission, and support you after launch." },
    ],
    related: ["ui-ux-design", "web-development"],
  },
  {
    slug: "web-development",
    group: "studio",
    title: "Web Platforms",
    short: "Fast, responsive websites and web apps, the front door to your AI.",
    accent: "blue",
    icon: "code",
    hero: {
      eyebrow: "Studio · Web Development",
      title: "Websites and web apps",
      highlight: "built for what's next.",
      lead:
        "We build fast, secure, scalable websites and web applications that reflect your brand and are ready to plug into AI: chat assistants, smart search, personalisation and automated workflows.",
    },
    offerings: [
      { title: "Custom Website Development", text: "Fully customised, scalable websites that reflect your brand with seamless functionality." },
      { title: "Full-Stack Web Apps", text: "Customer portals and enterprise apps built with modern stacks like React and Node.js." },
      { title: "E-commerce Development", text: "Online stores with secure payments, intuitive navigation and optimised checkout." },
      { title: "AI Integrations", text: "Chat assistants, semantic search and personalisation wired into your site." },
      { title: "CMS & Headless Platforms", text: "Easy content management with WordPress, headless CMS or custom admin panels." },
      { title: "Performance, Security & Support", text: "Speed optimisation, security hardening, API development and ongoing maintenance." },
    ],
    useCases: [
      { label: "Brands", text: "Marketing sites that load fast and convert, like Royal Xpose and Delft Village Stay." },
      { label: "Platforms", text: "Booking and listing platforms, like WedsBook." },
      { label: "Clubs & communities", text: "Member sites with events and payments, like Ignite Sports Club." },
    ],
    deliverables: ["Sitemap & content plan", "Responsive build", "CMS setup", "SEO foundations", "Security hardening", "Care plan"],
    stack: ["React", "Next.js", "Vite", "Node.js", "TypeScript", "WordPress", "Shopify"],
    faqs: [
      { q: "Can you rebuild our existing site?", a: "Yes. We migrate your content, keep your SEO with proper redirects, and clean up anything insecure along the way." },
      { q: "Do you offer maintenance?", a: "Yes. Our care plans cover updates, backups, security monitoring and small improvements." },
    ],
    related: ["ui-ux-design", "ai-agents-automation"],
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);
