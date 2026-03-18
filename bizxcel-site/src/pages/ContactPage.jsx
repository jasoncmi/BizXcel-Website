import { Mail, Phone, MapPin, Clock, ArrowRight, Sparkles } from 'lucide-react';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-page__hero">
        <div className="container">
          <span className="section-label">Get in Touch</span>
          <h1 className="section-title">
            Let's Solve Your{' '}
            <span className="gradient-text">Data Challenges Together</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Book a free consultation to discuss how BizXcel can transform your data into a competitive advantage.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="contact-page__grid">
          <div className="contact-page__form-wrap glass-card">
            <div className="contact-page__form-badge">
              <Sparkles size={14} />
              <span>Free Data Health Check</span>
            </div>
            <h2>Book Your Free Assessment</h2>
            <p className="contact-page__form-desc">
              Tell us about your data challenges and we'll schedule a complimentary consultation to map out solutions.
            </p>
            <form className="contact-page__form" onSubmit={e => e.preventDefault()}>
              <div className="contact-page__row">
                <div className="contact-page__field">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" placeholder="John" />
                </div>
                <div className="contact-page__field">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" placeholder="Smith" />
                </div>
              </div>
              <div className="contact-page__field">
                <label htmlFor="email">Work Email</label>
                <input type="email" id="email" placeholder="john@company.com" />
              </div>
              <div className="contact-page__field">
                <label htmlFor="company">Company</label>
                <input type="text" id="company" placeholder="Your company name" />
              </div>
              <div className="contact-page__field">
                <label htmlFor="interest">Area of Interest</label>
                <select id="interest">
                  <option value="">Select a service...</option>
                  <option>Custom Development</option>
                  <option>AI & Data Science</option>
                  <option>Qlik Administration</option>
                  <option>Automated Reporting</option>
                  <option>Expert Consulting</option>
                  <option>Training Services</option>
                  <option>Data Blending</option>
                  <option>Custom Programming</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="contact-page__field">
                <label htmlFor="message">Tell Us About Your Challenge</label>
                <textarea id="message" rows={4} placeholder="Describe your data challenge or project goals..." />
              </div>
              <button type="submit" className="btn btn-primary btn--lg contact-page__submit">
                Request Free Assessment <ArrowRight size={18} />
              </button>
            </form>
          </div>

          <div className="contact-page__info">
            <div className="glass-card contact-page__info-card">
              <h3>Head Office — Canada</h3>
              <div className="contact-page__info-items">
                <div className="contact-page__info-item">
                  <MapPin size={20} />
                  <div>
                    <strong>Address</strong>
                    <span>820 Stewart Blvd, P.O Box 74<br />Brockville, ON K6V 5T7</span>
                  </div>
                </div>
                <div className="contact-page__info-item">
                  <Phone size={20} />
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+16133422200">1-613-342-2200</a>
                  </div>
                </div>
                <div className="contact-page__info-item">
                  <Phone size={20} />
                  <div>
                    <strong>Toll-Free</strong>
                    <a href="tel:+18669052228">1-866-905-2228</a>
                  </div>
                </div>
                <div className="contact-page__info-item">
                  <Mail size={20} />
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@bizxcel.com">info@bizxcel.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card contact-page__info-card">
              <h3>New York Office — USA</h3>
              <div className="contact-page__info-items">
                <div className="contact-page__info-item">
                  <MapPin size={20} />
                  <div>
                    <strong>Location</strong>
                    <span>East Syracuse, NY 13057</span>
                  </div>
                </div>
                <div className="contact-page__info-item">
                  <Phone size={20} />
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+13159076745">315-907-6745</a>
                  </div>
                </div>
                <div className="contact-page__info-item">
                  <Clock size={20} />
                  <div>
                    <strong>Response Time</strong>
                    <span>Within 24 hours</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card contact-page__promise">
              <h3>Our Promise</h3>
              <ul>
                <li>✓ No sales pressure — just honest advice</li>
                <li>✓ We treat each client as a true partnership</li>
                <li>✓ Consultation is completely free with no obligation</li>
                <li>✓ You'll speak to a senior consultant, not a sales rep</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
