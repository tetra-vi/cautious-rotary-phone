import { asset } from "../lib/asset";
import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router";
import { capabilities, clients, contact, type ClientLogo, method, scenarios, studio, testimonials, work } from "../content";
import { formatDate, posts } from "../lib/posts";
import { Select, type SelectOption } from "./Select";
import { Icon, Reveal, SectionHead, SpotCard } from "./ui";

/* ---------- trust ---------- */
function LogoRail({ items, reverse }: { items: ClientLogo[]; reverse?: boolean }) {
  return (
    <ul className={`rail${reverse ? " reverse" : ""}`}>
      {[...items, ...items].map((c, i) => (
        <li key={i} className={`logo-tile${c.tone ? " tone" : ""}`} aria-hidden={i >= items.length || undefined}>
          <img src={asset(`/assets/clients/${c.logo}.png`)} alt={i >= items.length ? "" : c.name} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

export function Trust() {
  const half = Math.ceil(clients.length / 2);
  return (
    <section className="trust" aria-labelledby="trust-title">
      <div className="container">
        <Reveal>
          <div className="trust-panel">
            <div className="trust-intro">
              <span className="eyebrow">Trusted by growing brands</span>
              <p id="trust-title" className="trust-title">
                Teams in hospitality, retail, sport and services build with Tetra VI.
              </p>
              <div className="trust-count">
                <strong>{clients.length}</strong>
                <span>
                  brands shipped
                  <br />
                  and counting
                </span>
              </div>
            </div>
            <div className="trust-rails">
              <LogoRail items={clients.slice(0, half)} />
              <LogoRail items={clients.slice(half)} reverse />
              <span className="trust-scan" aria-hidden="true" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- capabilities bento ---------- */
const flow = ["Trigger", "Reason", "Act", "Report"];

export function Capabilities() {
  const [live, setLive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setLive((x) => (x + 1) % flow.length), 1300);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section" id="capabilities">
      <div className="container">
        <SectionHead
          eyebrow="What we build"
          title={
            <>
              AI that moves the <span className="grad-text">needle</span>, not just the demo.
            </>
          }
          text="From autonomous agents to production-grade ML, we design, build and run the intelligence layer of your business."
        />
        <div className="bento">
          {capabilities.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06} className={`bento-cell b-${c.id}`}>
              <SpotCard className={`c-${c.accent} ${c.featured ? "featured" : ""}`}>
                {c.featured && <span className="badge">FLAGSHIP</span>}
                <div className="icon">
                  <Icon name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link to={c.to} className="link-arrow card-link">
                  Explore <Icon name="arrow" />
                </Link>
                {c.featured && (
                  <div className="agent-flow" aria-hidden="true">
                    {flow.map((f, j) => (
                      <div key={f} className={`flow-step${j === live ? " live" : ""}`}>
                        <b>0{j + 1}</b>
                        {f}
                      </div>
                    ))}
                  </div>
                )}
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- method ---------- */
export function Method() {
  return (
    <section className="section" id="method">
      <div className="container">
        <SectionHead
          eyebrow="The Tetra method"
          title={
            <>
              Four moves. <span className="grad-text">One intelligent system.</span>
            </>
          }
          text="Our logo isn't decoration. Each shape is a stage of how we take AI from idea to impact."
        />
        <div className="method">
          {method.map((m, i) => (
            <Reveal key={m.n} delay={i * 0.08}>
              <SpotCard className={`step a-${m.accent}`}>
                <span className="num">{m.n}</span>
                <span className="bar" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- agent lab (interactive simulation) ---------- */
export function AgentLab() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const sc = scenarios[active];

  useEffect(() => {
    setShown(0);
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setShown(n);
      if (n > sc.steps.length) clearInterval(id);
    }, 900);
    return () => clearInterval(id);
  }, [active, sc.steps.length]);

  const roleClass = { INPUT: "role-in", AGENT: "role-ai", ACTION: "role-act" } as const;

  return (
    <section className="section" id="lab">
      <div className="container playground">
        <div>
          <SectionHead
            eyebrow="Agent lab"
            title={
              <>
                Watch an agent <span className="grad-text">work</span>.
              </>
            }
            text="Pick a use case. Each one is a pattern we build and tailor to your tools, data and rules."
          />
          <div className="tabs" role="tablist" aria-label="Agent scenarios">
            {scenarios.map((s, i) => (
              <button key={s.id} role="tab" aria-selected={i === active} className="tab" onClick={() => setActive(i)}>
                <span className="dot" />
                <strong>{s.title}</strong>
                <span>{s.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="glass sim" role="tabpanel" aria-live="polite">
            <div className="sim-bar">
              <span>tetra://agents/{sc.id}</span>
              <span className="live">
                <i /> RUNNING
              </span>
            </div>
            <div className="sim-body">
              <AnimatePresence mode="popLayout">
                {sc.steps.slice(0, shown).map((st, i) => (
                  <motion.div
                    key={`${sc.id}-${i}`}
                    className="sim-row"
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className={`role ${roleClass[st.role]}`}>{st.role}</span>
                    <p>
                      {st.text}
                      {st.note && <small>{st.note}</small>}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
              <AnimatePresence>
                {shown > sc.steps.length && (
                  <motion.div
                    key={`${sc.id}-result`}
                    className="sim-result"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <strong className="grad-text">{sc.result.value}</strong>
                    <span>{sc.result.label}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <p className="sim-note">Illustrative simulation. Results vary by data and workflow.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- studio (secondary services) ---------- */
export function Studio() {
  return (
    <section className="section section-tight" id="studio">
      <div className="container">
        <SectionHead
          eyebrow="Also from our studio"
          title="Digital products, with AI built in."
          text="When your AI needs a home, our design and engineering team builds it: interfaces, apps and platforms."
        />
        <div className="studio">
          {studio.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <SpotCard className="mini">
                <div className="icon">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Link to={s.to} className="link-arrow card-link">
                  Learn more <Icon name="arrow" />
                </Link>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- work ---------- */
export function Work() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          eyebrow="Selected work"
          title={
            <>
              Brands we've helped <span className="grad-text">launch & grow</span>.
            </>
          }
        />
        <div className="work-grid">
          {work.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 3) * 0.08}>
              <SpotCard className="work">
                <figure>
                  <img src={w.img} alt={`${w.title} project`} loading="lazy" />
                </figure>
                <div className="meta">
                  <h3>{w.title}</h3>
                  <span>{w.tag}</span>
                </div>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- insights ---------- */
export function Insights() {
  const [lead, ...rest] = posts.slice(0, 4);
  return (
    <section className="section" id="insights">
      <div className="container">
        <SectionHead
          eyebrow="Insights"
          title={
            <>
              Thinking out loud about <span className="grad-text">applied AI</span>.
            </>
          }
        />
        <div className="insights">
          <Reveal>
            <Link to={`/insights/${lead.slug}`} className="glass card post lead-post">
              <figure>
                <img src={lead.cover} alt="" loading="lazy" />
              </figure>
              <div className="body">
                <time>{formatDate(lead.date)}</time>
                <h3>{lead.title}</h3>
                <p>{lead.excerpt}</p>
                <span className="link-arrow">
                  Read article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          </Reveal>
          <div className="post-list">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link to={`/insights/${p.slug}`} className="glass card post">
                  <figure>
                    <img src={p.cover} alt="" loading="lazy" />
                  </figure>
                  <div className="body">
                    <time>{formatDate(p.date)}</time>
                    <h3>{p.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="section-foot">
          <Link to="/insights" className="btn btn-ghost">
            All insights <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */
export function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <SectionHead eyebrow="Client voices" title="Partners, not vendors." center />
        <div className="quotes">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <SpotCard as="figure" className="quote">
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="avatar">
                    {t.name.replace(/^[A-Z]\.\s/, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </span>
                </figcaption>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
export const interests = [
  "AI Agents & Automation",
  "Custom ML Models",
  "Chatbots & Virtual Assistants",
  "Data Analytics & BI",
  "Design / Web / App Development",
];

const interestOptions: SelectOption[] = [
  { value: interests[0], icon: "agent", hint: "Agents that act across your tools" },
  { value: interests[1], icon: "model", hint: "Prediction, vision & language models" },
  { value: interests[2], icon: "chat", hint: "24/7 support and sales assistants" },
  { value: interests[3], icon: "chart", hint: "Dashboards, pipelines & forecasting" },
  { value: interests[4], icon: "code", hint: "Products, sites and apps" },
];

export function Contact({ interest = interests[0] }: { interest?: string }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `AI project enquiry: ${f.get("interest")}`;
    const body = `Name: ${f.get("name")}\nCompany: ${f.get("company")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <div className="glass cta">
            <div>
              <span className="eyebrow">Ready when you are</span>
              <h2>
                Let's build your <span className="grad-text">AI advantage</span>.
              </h2>
              <p>
                Tell us where your team loses time or where your data goes unused. We'll come back with a clear,
                practical plan for what AI can do for you.
              </p>
              <div className="contact-lines">
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" /> {contact.email}
                </a>
                <a href={contact.phoneHref}>
                  <Icon name="call" /> {contact.phone}
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" /> Chat on WhatsApp
                </a>
              </div>
            </div>
            <form className="contact" onSubmit={onSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">NAME</label>
                  <input id="name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="company">COMPANY</label>
                  <input id="company" name="company" autoComplete="organization" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">WORK EMAIL</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="interest">I'M INTERESTED IN</label>
                <Select id="interest" name="interest" options={interestOptions} defaultValue={interest} />
              </div>
              <div className="field">
                <label htmlFor="message">WHAT WOULD YOU LIKE TO AUTOMATE?</label>
                <textarea id="message" name="message" required />
              </div>
              <button className="btn btn-primary" type="submit">
                Send enquiry <Icon name="arrow" />
              </button>
              <p className="form-note">Opens your email app with the details filled in.</p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
