import { asset } from "../lib/asset";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getPost, loadPostBody, posts, slugify, type PostMeta } from "../lib/posts";
import { getAuthor, type Author } from "../authors";
import { PostCard } from "../components/PostCard";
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
      <img src={typeof src === "string" ? asset(src) : ""} alt={alt ?? ""} loading="lazy" />
      {alt && <figcaption>{alt}</figcaption>}
    </figure>
  ),
  p: ({ children, node }) => {
    // avoid <figure> inside <p> for image-only paragraphs
    const onlyImg = node?.children?.length === 1 && (node.children[0] as { tagName?: string }).tagName === "img";
    return onlyImg ? <>{children}</> : <p>{children}</p>;
  },
  pre: ({ children, node }) => {
    const code = node?.children?.[0] as { properties?: { className?: string[] } } | undefined;
    const isPrompt = code?.properties?.className?.includes("language-text");
    return (
      <div className={`code-block${isPrompt ? " is-prompt" : ""}`}>
        {isPrompt && <span className="code-label">Example prompt</span>}
        <pre>{children}</pre>
      </div>
    );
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

function Byline({ author, post }: { author?: Author; post: PostMeta }) {
  return (
    <div className="byline">
      {author ? (
        <div className="byline-author">
          <img src={author.avatar} alt="" width={44} height={44} />
          <div>
            <strong>{author.name}</strong>
            <span>{author.role}</span>
          </div>
        </div>
      ) : (
        <div className="byline-author">
          <img src={asset("/assets/brand/tetravi-mark.svg")} alt="" width={44} height={44} className="is-mark" />
          <div>
            <strong>Tetra VI Team</strong>
            <span>AI Solutions Studio</span>
          </div>
        </div>
      )}
      <div className="byline-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readMinutes} min read</span>
      </div>
    </div>
  );
}

function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const enc = encodeURIComponent;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="share" aria-label="Share this article">
      <span className="share-label">Share</span>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
        <Icon name="linkedin" />
      </a>
      <a href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp">
        <Icon name="whatsapp" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
        <Icon name="facebook" />
      </a>
      <button type="button" onClick={copy} aria-label="Copy link" className={copied ? "is-copied" : undefined}>
        {copied ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
        )}
      </button>
      <span className="share-toast" role="status">{copied ? "Link copied" : ""}</span>
    </div>
  );
}

export default function Article() {
  const { slug } = useParams();
  const post = getPost(slug);
  const author = getAuthor(post?.author);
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
          const text = l.replace(/^##\s+/, "").replace(/[*_`\\]/g, "").trim();
          // the list numbers itself, so drop a heading's own "1." prefix
          return { text: text.replace(/^\d+\.\s*/, ""), id: slugify(text) };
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
  const more = [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3);

  const tocList = (
    <ol>
      {toc.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className={activeId === h.id ? "active" : ""}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <motion.div className="read-progress" style={{ scaleX: progress }} />
      <article className="article">
        <div className="container article-grid">
          <header className="article-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <Link to="/insights">Insights</Link> <span>/</span>{" "}
              <span aria-current="page">{post.category}</span>
            </nav>
            <motion.span className="article-cat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              {post.category}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              {post.title}
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <Byline author={author} post={post} />
            </motion.div>
          </header>

          <motion.figure className="article-cover" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9 }}>
            <img src={post.cover} alt="" />
          </motion.figure>

          <aside className="toc" aria-label="On this page">
            {toc.length > 0 && (
              <>
                <h4>On this page</h4>
                {tocList}
              </>
            )}
            <a className="btn btn-primary btn-sm toc-cta" href="#article-cta">
              Talk to us <Icon name="arrow" />
            </a>
          </aside>

          <div className="article-main">
            {toc.length > 2 && (
              <details className="toc-mobile">
                <summary>On this page · {toc.length} sections</summary>
                {tocList}
              </details>
            )}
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

            <footer className="article-foot">
              <div className="article-tags">
                <span>Filed under</span>
                <Link to={`/insights?topic=${encodeURIComponent(post.category)}`} className="article-cat">
                  {post.category}
                </Link>
              </div>
              <Share title={post.title} />
            </footer>

            {author && (
              <div className="author-card">
                <img src={author.avatar} alt="" width={72} height={72} />
                <div>
                  <span className="author-kicker">Written by</span>
                  <strong>{author.name}</strong>
                  <span className="author-role">{author.role}, Tetra VI</span>
                  <p>{author.bio}</p>
                </div>
              </div>
            )}
          </div>

          <aside className="share-rail">
            <Share title={post.title} />
          </aside>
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
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
