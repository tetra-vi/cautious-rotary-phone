import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getPost, loadPostBody, posts, slugify } from "../lib/posts";
import { Icon, Reveal } from "../components/ui";
import { usePageMeta } from "../lib/meta";
import NotFound from "./NotFound";

const textOf = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join("")
      : n && typeof n === "object" && "props" in n
        ? textOf((n as { props: { children?: ReactNode } }).props.children)
        : "";

// Safe rendering: react-markdown never executes raw HTML from the source.
const components: Components = {
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={slugify(textOf(children))}>{children}</h3>,
  img: ({ src, alt }) => (
    <figure className="md-figure">
      <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" />
      {alt && <figcaption>{alt}</figcaption>}
    </figure>
  ),
  p: ({ children, node }) => {
    // avoid <figure> inside <p> for image-only paragraphs
    const onlyImg = node?.children?.length === 1 && (node.children[0] as { tagName?: string }).tagName === "img";
    return onlyImg ? <>{children}</> : <p>{children}</p>;
  },
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link to={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer nofollow">
        {children}
      </a>
    ),
  table: ({ children }) => (
    <div className="md-table">
      <table>{children}</table>
    </div>
  ),
};

export default function Article() {
  const { slug } = useParams();
  const post = getPost(slug);
  const [body, setBody] = useState<string | null>(null);
  const [activeId, setActiveId] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  usePageMeta(post?.title ?? "Not found", post?.excerpt);

  useEffect(() => {
    if (!post) return;
    setBody(null);
    let alive = true;
    loadPostBody(post.slug).then((b) => alive && setBody(b));
    return () => {
      alive = false;
    };
  }, [post]);

  const toc = useMemo(
    () =>
      (body ?? "")
        .split("\n")
        .filter((l) => /^##\s/.test(l))
        .map((l) => {
          const text = l.replace(/^##\s+/, "").replace(/[*_`]/g, "").trim();
          return { text, id: slugify(text) };
        }),
    [body]
  );

  // highlight current heading in the table of contents
  useEffect(() => {
    if (!toc.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    const t = setTimeout(() => toc.forEach((h) => { const el = document.getElementById(h.id); if (el) io.observe(el); }), 100);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [toc]);

  if (!post) return <NotFound />;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <motion.div className="read-progress" style={{ scaleX: progress }} />
      <article className="article">
        <header className="container article-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/insights">Insights</Link>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            {post.title}
          </motion.h1>
          <motion.div className="article-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <span className="author">
              <img src="/assets/brand/tetravi-mark.svg" alt="" width={18} /> Tetra VI Team
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readMinutes} min read</span>
          </motion.div>
          <motion.figure className="article-cover" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 1 }}>
            <img src={post.cover} alt="" />
          </motion.figure>
        </header>

        <div className="container article-layout">
          <aside className="toc" aria-label="On this page">
            {toc.length > 0 && (
              <>
                <h4>On this page</h4>
                <ul>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className={activeId === h.id ? "active" : ""}>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <a className="btn btn-primary btn-sm toc-cta" href="#article-cta">
              Talk to us <Icon name="arrow" />
            </a>
          </aside>

          <div className="prose">
            {body === null ? (
              <div className="skeleton" aria-busy="true">
                <span /> <span /> <span /> <span />
              </div>
            ) : (
              <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
                {body}
              </Markdown>
            )}
          </div>
        </div>
      </article>

      <section className="section section-tight" id="article-cta">
        <div className="container">
          <Reveal>
            <div className="glass cta cta-slim">
              <div>
                <span className="eyebrow">Put this into practice</span>
                <h2>
                  Want AI like this <span className="grad-text">working for you?</span>
                </h2>
              </div>
              <div className="cta-actions">
                <Link className="btn btn-primary" to="/services/ai-agents-automation">
                  Explore AI Agents <Icon name="arrow" />
                </Link>
                <Link className="btn btn-ghost" to="/#contact">
                  Book a call
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <h2 className="more-title">Keep reading</h2>
          <div className="post-grid">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.07}>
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
      </section>
    </>
  );
}
