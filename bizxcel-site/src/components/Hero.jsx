import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>
      <div className="container hero__content">
        <div className="hero__badge">
          <Sparkles size={14} />
          <span>Analytics & Software Development</span>
        </div>
        <h1 className="hero__title">
          Drowning in Data but{' '}
          <span className="gradient-text">Starving for Insight?</span>
        </h1>
        <p className="hero__subtitle">
          We thrive on tackling complex problems and making technology simpler,
          smarter, and less painful. From custom BI solutions to AI-powered
          analytics, we transform your data into your greatest competitive advantage.
        </p>
        <div className="hero__actions">
          <Link to="/contact" className="btn btn-primary">
            Schedule Free Consultation
            <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn btn-secondary">
            Explore Our Services
          </Link>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <strong>15+</strong> <span>Years Experience</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>500+</strong> <span>Projects Delivered</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>98%</strong> <span>Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
}
