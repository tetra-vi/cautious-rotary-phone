import { Link } from "react-router";
import { motion } from "motion/react";
import { formatDate, posts } from "../lib/posts";
import { Icon, Reveal } from "../components/ui";
import { usePageMeta } from "../lib/meta";

export default function InsightsIndex() {
  usePageMeta("Insights", "Practical articles on agentic AI, AI coding tools, machine learning and data science from the Tetra VI team.");
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="page-hero">
        <div className="container narrow-hero">
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Insights
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            Notes from the <span className="grad-text">AI frontier</span>.
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            Practical, hype-free writing on agentic AI, AI-assisted engineering, machine learning and data.
          </motion.p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <Reveal>
            <Link to={`/insights/${featured.slug}`} className="glass card feature-post">
              <figure>
                <img src={featured.cover} alt="" />
              </figure>
              <div className="body">
                <span className="badge">LATEST</span>
                <time>
                  {formatDate(featured.date)} · {featured.readMinutes} min read
                </time>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="link-arrow">
                  Read article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="post-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.07}>
                <Link to={`/insights/${p.slug}`} className="glass card post">
                  <figure>
                    <img src={p.cover} alt="" loading="lazy" />
                  </figure>
                  <div className="body">
                    <time>
                      {formatDate(p.date)} · {p.readMinutes} min read
                    </time>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
