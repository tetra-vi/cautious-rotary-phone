import { useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { getService, type Service } from "../services";
import { Contact, interests, Method } from "../components/Sections";
import { Icon, Reveal, SectionHead, SpotCard } from "../components/ui";
import { usePageMeta } from "../lib/meta";
import NotFound from "./NotFound";

const interestFor = (s: Service) =>
  s.slug === "ai-agents-automation" ? interests[0]
  : s.slug === "ai-machine-learning" ? interests[1]
  : s.slug === "data-analytics-business-intelligence" ? interests[3]
  : interests[4];

/** Glowing orb with the service icon, orbited by its tech stack. */
function ServiceVisual({ s }: { s: Service }) {
  const chips = s.stack.slice(0, 8);
  return (
    <div className={`svc-visual a-${s.accent}`} aria-hidden="true">
      <div className="svc-ring r1" />
      <div className="svc-ring r2" />
      <div className="svc-ring r3" />
      <div className="svc-orb">
        <Icon name={s.icon} />
      </div>
      <div className="svc-orbit">
        {chips.map((c, i) => (
          <span key={c} className="svc-chip" style={{ ["--a" as string]: `${(360 / chips.length) * i}deg` }}>
            <span>{c}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Faq({ items }: { items: Service["faqs"] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div key={f.q} className={`glass faq-item${open === i ? " open" : ""}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <i aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="faq-body"
              >
                <p>{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const s = getService(slug);
  usePageMeta(s?.title ?? "Not found", s ? `${s.short} ${s.hero.lead.slice(0, 110)}` : undefined);
  if (!s) return <NotFound />;

  const related = s.related.map((r) => getService(r)).filter(Boolean) as Service[];

  return (
    <>
      <section className="page-hero svc-hero">
        <div className="container svc-hero-grid">
          <div>
            <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Link to="/">Home</Link> <span>/</span> <Link to="/services">Services</Link> <span>/</span>{" "}
              <span aria-current="page">{s.title}</span>
            </motion.nav>
            <motion.span className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              {s.hero.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.hero.title} <span className="grad-text">{s.hero.highlight}</span>
            </motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              {s.hero.lead}
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <a className="btn btn-primary" href="#contact">
                Start a project <Icon name="arrow" />
              </a>
              <a className="btn btn-ghost" href="#offerings">
                What's included
              </a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
            <ServiceVisual s={s} />
          </motion.div>
        </div>
      </section>

      <section className="section section-tight" id="offerings">
        <div className="container">
          <SectionHead eyebrow="What we deliver" title={<>Capabilities in <span className="grad-text">{s.title}</span></>} />
          <div className="offer-grid">
            {s.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 0.07}>
                <SpotCard className={`offer c-${s.accent}`}>
                  <span className="offer-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container usecase-wrap">
          <SectionHead eyebrow="Where it works" title="Real-world use cases" text="Patterns we tailor to your industry, data and workflows." />
          <div className="usecases">
            {s.useCases.map((u, i) => (
              <Reveal key={u.label} delay={i * 0.06}>
                <div className="glass usecase">
                  <span className={`uc-dot a-${s.accent}`} />
                  <div>
                    <strong>{u.label}</strong>
                    <p>{u.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Method />

      <section className="section section-tight">
        <div className="container two-col">
          <Reveal>
            <div className="glass panel">
              <span className="eyebrow">You get</span>
              <h3>Deliverables</h3>
              <ul className="checks">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass panel">
              <span className="eyebrow">Built with</span>
              <h3>Technology</h3>
              <div className="tech">
                {s.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions, answered." />
          <Faq items={s.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-tight">
          <div className="container">
            <SectionHead eyebrow="Pairs well with" title="Related services" />
            <div className="related">
              {related.map((r) => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="glass card svc-card">
                  <div className={`icon c-${r.accent}`}>
                    <Icon name={r.icon} />
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.short}</p>
                  <span className="link-arrow">
                    Explore <Icon name="arrow" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Contact interest={interestFor(s)} />
    </>
  );
}

