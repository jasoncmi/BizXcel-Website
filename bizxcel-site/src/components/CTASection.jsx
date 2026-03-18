import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__glow" />
      <div className="container cta-section__inner">
        <div className="cta-section__badge">
          <Zap size={14} />
          <span>Free Data Health Check</span>
        </div>
        <h2 className="cta-section__title">
          Ready to Turn Data into Your{' '}
          <span className="gradient-text">Competitive Advantage?</span>
        </h2>
        <p className="cta-section__subtitle">
          Book a free consultation with our analytics experts. We'll assess your current data landscape and identify quick wins that deliver measurable ROI.
        </p>
        <div className="cta-section__actions">
          <Link to="/contact" className="btn btn-primary btn--lg">
            Book a Free Assessment
            <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
