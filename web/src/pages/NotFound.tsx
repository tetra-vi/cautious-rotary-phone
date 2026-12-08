import { Link } from "react-router";
import { Icon } from "../components/ui";
import { usePageMeta } from "../lib/meta";

export default function NotFound() {
  usePageMeta("Page not found");
  return (
    <section className="page-hero not-found">
      <div className="container narrow-hero">
        <span className="eyebrow">Error 404</span>
        <h1>
          This page drifted <span className="grad-text">out of orbit</span>.
        </h1>
        <p className="hero-lead">The page you're looking for doesn't exist or has moved.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">
            Back to home <Icon name="arrow" />
          </Link>
          <Link className="btn btn-ghost" to="/services">
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}
