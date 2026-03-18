import { Link } from 'react-router-dom';
import { Code2, GraduationCap, HeadphonesIcon, Settings, FileBarChart, Brain, Layers, Terminal, ArrowRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: Code2,
    title: 'Custom Development',
    desc: 'Custom BI dashboards, web applications, and data integrations tailored to your unique business requirements and challenges.',
    color: 'var(--accent-primary)',
  },
  {
    icon: Brain,
    title: 'AI & Data Science',
    desc: 'Predictive analytics, ML models, and AI-powered insights to predict top customers and outperform the competition.',
    color: 'var(--accent-secondary)',
  },
  {
    icon: Settings,
    title: 'Qlik Administration',
    desc: 'Expert Qlik Sense and QlikView management, optimization, and cloud migration. Qlik partner since 2009.',
    color: 'var(--accent-gold)',
  },
  {
    icon: FileBarChart,
    title: 'Automated Reporting',
    desc: 'NPrinting, Qalyptus, scheduled reports, and automated data delivery so insights reach the right people on time.',
    color: 'var(--accent-green)',
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Consulting',
    desc: 'Find the problem, build options, solve the problem. Strategic consulting with 25+ years of experience helping businesses succeed.',
    color: 'var(--accent-rose)',
  },
  {
    icon: GraduationCap,
    title: 'Training Services',
    desc: 'Hands-on Qlik, BI, and data literacy training to empower your team toward self-sufficiency — not create dependency.',
    color: '#0891B2',
  },
  {
    icon: Terminal,
    title: 'Custom Programming',
    desc: 'Fully custom solutions built with C#, Java, Python, JavaScript, and SQL when out-of-the-box doesn\'t solve your problems.',
    color: '#0E7490',
  },
  {
    icon: Layers,
    title: 'Data Blending',
    desc: 'Combine data from multiple sources and systems to create unified, actionable insights across your entire organization.',
    color: '#6D28D9',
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
            From consulting and custom development to AI-powered analytics, every solution is crafted to increase productivity, improve efficiency, and reduce costs.
          </p>
        </div>
        <div className="services__grid-8">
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
