import { Link } from 'react-router-dom';
import { BarChart3, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const links = {
  Services: [
    { label: 'Custom Development', to: '/services' },
    { label: 'AI & Data Science', to: '/ai-innovation' },
    { label: 'Qlik Administration', to: '/services' },
    { label: 'Automated Reporting', to: '/services' },
    { label: 'Expert Consulting', to: '/services' },
    { label: 'Training Services', to: '/services' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Industries', to: '/industries' },
    { label: 'Resources', to: '/resources' },
    { label: 'Case Studies', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <BarChart3 size={24} />
              <span>BizXcel<sup>™</sup></span>
            </Link>
            <p className="footer__desc">
              We're obsessed with finding solutions to the most complex data challenges to help improve business outcomes.
            </p>
            <div className="footer__contact-items">
              <a href="mailto:info@bizxcel.com"><Mail size={16} /> info@bizxcel.com</a>
              <a href="tel:+1234567890"><Phone size={16} /> (555) 123-4567</a>
              <span><MapPin size={16} /> United States</span>
            </div>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="footer__col">
              <h4>{title}</h4>
              <ul>
                {items.map(item => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer__col">
            <h4>Stay Updated</h4>
            <p className="footer__newsletter-desc">Get the latest insights on data strategy and analytics.</p>
            <form className="footer__newsletter" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" aria-label="Email address" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} BizXcel™. All rights reserved.</p>
          <div className="footer__badges">
            <span className="footer__badge">Qlik Partner</span>
            <span className="footer__badge">Epicor Partner</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
