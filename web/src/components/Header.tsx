import { asset } from "../lib/asset";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { nav } from "../content";
import { Icon } from "./ui";

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Tetra VI home">
      <img src={asset("/assets/brand/tetravi-mark.svg")} alt="" width={30} height={39} />
      <span className="wordmark">
        TETRA<small>vi</small>
      </span>
    </Link>
  );
}

export default function Header() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [spy, setSpy] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  // on the home page, highlight the in-page section currently in view
  useEffect(() => {
    setSpy("");
    if (pathname !== "/") return;
    const ids = nav.filter((n) => n.to.startsWith("/#")).map((n) => n.to.slice(2));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSpy(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const t = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); }), 300);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);

  const isActive = (to: string) => (to.startsWith("/#") ? pathname === "/" && spy === to.slice(2) : pathname.startsWith(to));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <nav className="container nav" aria-label="Main">
        <Logo />
        <ul className="nav-links">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className={isActive(n.to) ? "active" : ""} aria-current={isActive(n.to) ? "page" : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-cta">
          {/* pages with a contact section scroll to it; others go to the home page's */}
          <Link
            className="btn btn-primary btn-sm"
            to={pathname === "/" || pathname.startsWith("/services") ? "#contact" : "/#contact"}
          >
            Book a Strategy Call <Icon name="arrow" />
          </Link>
          <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
