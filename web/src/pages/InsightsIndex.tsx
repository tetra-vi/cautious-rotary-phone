import { Link, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { categories, formatDate, posts } from "../lib/posts";
import { getAuthor } from "../authors";
import { Icon, Reveal } from "../components/ui";
import { PostCard } from "../components/PostCard";
import { usePageMeta } from "../lib/meta";

export default function InsightsIndex() {
  usePageMeta("Insights", "Practical articles on agentic AI, AI coding tools, machine learning and data science from the Tetra VI team.");
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic");
  const active = topic && categories.includes(topic) ? topic : null;
  const list = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = list;
  const fa = getAuthor(featured.author);

  const setTopic = (t: string | null) => setParams(t ? { topic: t } : {}, { replace: true, preventScrollReset: true });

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
            Practical, hype-free writing on agentic AI, AI-assisted engineering, machine learning and data, from the
            people building it.
          </motion.p>
        </div>
      </section>

      <section className="section section-tight insights-list">
        <div className="container">
          <div className="topic-bar" role="group" aria-label="Filter by topic">
            <button type="button" className={!active ? "is-active" : undefined} aria-pressed={!active} onClick={() => setTopic(null)}>
              All <span>{posts.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c} type="button" className={active === c ? "is-active" : undefined} aria-pressed={active === c} onClick={() => setTopic(c)}>
                {c} <span>{posts.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>

          <Reveal key={`f-${active}`}>
            <Link to={`/insights/${featured.slug}`} className="glass card feature-post">
              <figure>
                <img src={featured.cover} alt="" />
              </figure>
              <div className="body">
                <div className="feature-top">
                  <span className="badge">{active ? "LATEST IN TOPIC" : "LATEST"}</span>
                  <span className="post-cat">{featured.category}</span>
                </div>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className="post-foot">
                  {fa && <img src={fa.avatar} alt="" width={36} height={36} />}
                  <span className="post-by">
                    {fa ? fa.name : "Tetra VI Team"}
                    {fa && <small>{fa.role}</small>}
                  </span>
                  <span className="post-meta">
                    {formatDate(featured.date)} · {featured.readMinutes} min read
                  </span>
                </div>
                <span className="link-arrow">
                  Read article <Icon name="arrow" />
                </span>
              </div>
            </Link>
          </Reveal>

          {rest.length > 0 && (
            <div className="post-grid">
              {rest.map((p, i) => (
                <Reveal key={`${active}-${p.slug}`} delay={(i % 3) * 0.07}>
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
