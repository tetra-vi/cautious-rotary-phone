import { Link } from "react-router";
import { contact } from "../content";
import { services } from "../services";
import { Logo } from "./Header";
import { Icon } from "./ui";

export default function Footer() {
  const ai = services.filter((s) => s.group === "ai");
  const studio = services.filter((s) => s.group === "studio");
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              Tetra VI builds AI agents, machine learning and intelligent automation, combining creativity and
              technology to drive growth. Innovating today, transforming tomorrow.
            </p>
            <div className="socials">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="facebook" />
              </a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <Icon name="whatsapp" />
              </a>
            </div>
          </div>
          <div>
            <h4>AI Solutions</h4>
            <ul>
              {ai.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              {studio.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/services">All Services</Link></li>
              <li><Link to="/#method">Our Method</Link></li>
              <li><Link to="/#work">Work</Link></li>
              <li><Link to="/insights">Insights</Link></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Tetra VI. All rights reserved.</span>
          <span>Intelligence, engineered.</span>
        </div>
      </div>
    </footer>
  );
}
