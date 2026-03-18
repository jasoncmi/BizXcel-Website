import { Link } from 'react-router-dom';
import { Code2, GraduationCap, HeadphonesIcon, Settings, FileBarChart, Brain, ArrowRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: Code2,
    title: 'Custom Development',
    desc: 'Tailored BI dashboards, applications, and integrations built around your unique business requirements.',
    color: 'var(--accent-primary)',
  },
  {
    icon: Brain,
    title: 'AI & Data Science',
    desc: 'Predictive analytics, ML models, and AI-powered insights to forecast trends and outperform competition.',
    color: 'var(--accent-secondary)',
  },
  {
    icon: Settings,
    title: 'Qlik Administration',
    desc: 'Expert Qlik Sense and QlikView management, optimization, and cloud migration services.',
    color: 'var(--accent-gold)',
  },
  {
    icon: FileBarChart,
    title: 'Automated Reporting',
    desc: 'NPrinting, scheduled reports, and automated data delivery so insights reach the right people on time.',
    color: 'var(--accent-green)',
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Consulting',
    desc: 'Strategic data consulting to identify problems, build options, and implement solutions that drive ROI.',
    color: 'var(--accent-rose)',
  },
  {
    icon: GraduationCap,
    title: 'Training Services',
    desc: 'Hands-on Qlik, BI, and data literacy training to empower your team — not create dependency.',
    color: '#06B6D4',
  },
];

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="services__header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">
            Solutions Built to <span className="gradient-text">Solve Real Problems</span>
          </h2>
          <p className="section-subtitle">
            From custom BI development to AI-powered analytics, every solution is crafted to increase productivity, improve efficiency, and reduce costs.
          </p>
        </div>
        <div className="grid-3 services__grid">
          {services.map((s, i) => (
            <div key={i} className="glass-card services__card">
              <div className="services__icon" style={{ '--icon-color': s.color }}>
                <s.icon size={24} />
              </div>
              <h3 className="services__card-title">{s.title}</h3>
              <p className="services__card-desc">{s.desc}</p>
              <Link to="/services" className="btn-ghost">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
