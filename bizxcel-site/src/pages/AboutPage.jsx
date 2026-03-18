import { Heart, Target, Handshake, Lightbulb, Shield, Users, ArrowRight, Sparkles } from 'lucide-react';
import './AboutPage.css';

const values = [
  { icon: Heart, title: 'Obsessed with Solutions', desc: 'We don\'t just build software. We obsess over finding the right solution to your specific challenge.' },
  { icon: Target, title: 'True Partnership', desc: 'We treat each client as a real partnership and spend time upfront to deeply understand your goals and challenges.' },
  { icon: Handshake, title: 'Client Loyalty', desc: 'We have client partnerships that span over 20 years. Our customers trust us to focus on what matters to them.' },
  { icon: Lightbulb, title: 'Knowledge as Value', desc: 'Our agile team provides expert insight that enables people and organizations to move forward using knowledge as value.' },
  { icon: Shield, title: 'Real Business Value', desc: 'We focus on who it\'s for, what is the intended purpose and why, and how it will deliver real business value.' },
  { icon: Users, title: 'Talented Experts', desc: 'Our team is made up of talented Project Managers, Business Analysts, Programmers, and Developers.' },
];

const partners = ['Qlik', 'Qalyptus', 'Epicor', 'Microsoft', 'Power BI', 'SQL Server', 'Azure', 'AWS'];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-page__hero section">
        <div className="container">
          <div className="about-page__hero-content">
            <span className="section-label">Our Story</span>
            <h1 className="section-title">
              Making Your Job Easier and Your{' '}
              <span className="gradient-text">Organization Better</span>
            </h1>
            <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              BizXcel™ has been helping organizations transform their data into actionable insights since 2005.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="about-page__story">
          <div className="about-page__story-text">
            <span className="section-label">Who We Are</span>
            <h2 className="section-title">Founded in 2005</h2>
            <p>
              BizXcel™ was formed in 2005 through a collaboration of two companies — an Information Technology company and a training, consulting and facilitation company. The goal was to provide a full suite of services to customers across all industries.
            </p>
            <p>
              Our Analytics and Software Development division has over twenty years of providing innovative analytics solutions for small and mid-market industries across the globe. We support organizations in insurance, manufacturing, retail/wholesale and more.
            </p>
            <p>
              BizXcel™ has been a reputable Qlik Solution Provider for over 15 years, providing services to clients and support to other Qlik partners from implementations to highly complex solutions. Our reputation for solving the hard stuff is known in the Qlik partner community.
            </p>
            <p>
              Our legitimacy is evident through our client loyalty — to this day, we have client partnerships that span over 20 years. Our customers trust us to focus on what matters to them so they feel enabled to do their jobs better and more efficiently.
            </p>
          </div>
          <div className="about-page__story-stats">
            <div className="glass-card about-page__stat-card">
              <Sparkles size={24} style={{ color: 'var(--accent-primary)' }} />
              <strong>Since 2005</strong>
              <span>Company Founded</span>
            </div>
            <div className="glass-card about-page__stat-card">
              <Users size={24} style={{ color: 'var(--accent-secondary)' }} />
              <strong>20+ Years</strong>
              <span>Client Partnerships</span>
            </div>
            <div className="glass-card about-page__stat-card">
              <Target size={24} style={{ color: 'var(--accent-gold)' }} />
              <strong>Global Reach</strong>
              <span>Small & Mid-Market Industries</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-page__values-section">
        <div className="container">
          <div className="about-page__section-header">
            <span className="section-label">Our Approach</span>
            <h2 className="section-title">
              What Sets <span className="gradient-text">BizXcel™ Apart</span>
            </h2>
            <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              What differentiates BizXcel™ from other consulting firms is how we approach your challenges.
            </p>
          </div>
          <div className="grid-3 about-page__values">
            {values.map((v, i) => (
              <div key={i} className="glass-card about-page__value-card">
                <v.icon size={28} style={{ color: 'var(--accent-primary)', marginBottom: 16 }} />
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="about-page__section-header">
          <span className="section-label">Technology Ecosystem</span>
          <h2 className="section-title">
            Our <span className="gradient-text">Technology Partners</span>
          </h2>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            We partner with industry-leading technology providers to deliver comprehensive solutions.
          </p>
        </div>
        <div className="grid-4 about-page__partners">
          {partners.map(p => (
            <div key={p} className="glass-card about-page__partner-card">
              <span>{p}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
