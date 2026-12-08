import { Link } from "react-router";
import { motion } from "motion/react";
import { services, type Service } from "../services";
import { Contact } from "../components/Sections";
import { Icon, Reveal, SectionHead } from "../components/ui";
import { usePageMeta } from "../lib/meta";

function ServiceCard({ s, i, large }: { s: Service; i: number; large?: boolean }) {
  return (
    <Reveal delay={(i % 3) * 0.07} className={large && i === 0 ? "svc-span" : ""}>
      <Link
        to={`/services/${s.slug}`}
        className={`glass card svc-card c-${s.accent}${large && i === 0 ? " svc-featured" : ""}`}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
      >
        {large && i === 0 && <span className="badge">FLAGSHIP</span>}
        <div className="icon">
          <Icon name={s.icon} />
        </div>
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <div className="tech mini-tech">
          {s.stack.slice(0, 4).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <span className="link-arrow">
          Explore service <Icon name="arrow" />
        </span>
      </Link>
    </Reveal>
  );
}

export default function ServicesIndex() {
  usePageMeta("Services", "AI agents, machine learning, data analytics and BI, plus design, web, mobile and growth services from Tetra VI.");
  const ai = services.filter((s) => s.group === "ai");
  const studio = services.filter((s) => s.group === "studio");
  return (
    <>
      <section className="page-hero">
        <div className="container narrow-hero">
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Services
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            AI first. <span className="grad-text">Everything it needs</span>, too.
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            We lead with artificial intelligence (agents, machine learning and data) and back it with a full
            design and engineering studio, so your AI ships inside products people love to use.
          </motion.p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHead eyebrow="AI Solutions" title="The intelligence layer" />
          <div className="svc-grid">
            {ai.map((s, i) => (
              <ServiceCard key={s.slug} s={s} i={i} large />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHead eyebrow="Digital Studio" title="Where your AI lives" />
          <div className="svc-grid studio-grid">
            {studio.map((s, i) => (
              <ServiceCard key={s.slug} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
