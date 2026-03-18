import { Link } from 'react-router-dom';
import { Code2, Brain, Settings, FileBarChart, HeadphonesIcon, GraduationCap, ArrowRight, Check } from 'lucide-react';
import CTASection from '../components/CTASection';
import './ServicesPage.css';

const services = [
  {
    icon: Code2,
    title: 'Custom Development',
    color: 'var(--accent-primary)',
    desc: `We design and build custom BI dashboards, web applications, and data integrations tailored precisely to your business needs. Whether it's a Qlik Sense mashup, a custom data portal, or a complex ETL pipeline, we deliver production-ready solutions.`,
    features: ['Custom Qlik Sense & QlikView applications', 'Data warehouse design & ETL pipelines', 'Web application development', 'API integrations & system connectivity', 'Migration from legacy systems'],
  },
  {
    icon: Brain,
    title: 'AI & Data Science',
    color: 'var(--accent-secondary)',
    desc: 'Harness the power of artificial intelligence and machine learning to uncover patterns, predict outcomes, and automate decision-making. Our AI solutions transform raw data into strategic advantage.',
    features: ['Predictive analytics & forecasting', 'Customer behavior modeling', 'Natural language processing', 'Computer vision & image analysis', 'Automated anomaly detection'],
  },
  {
    icon: Settings,
    title: 'Qlik Administration',
    color: 'var(--accent-gold)',
    desc: 'Expert management and optimization of your Qlik environment. We handle everything from installation and configuration to performance tuning, security management, and cloud migration.',
    features: ['Qlik Sense & QlikView administration', 'Performance optimization & tuning', 'Security & governance setup', 'Cloud migration (SaaS, Client-Managed)', 'Environment health monitoring'],
  },
  {
    icon: FileBarChart,
    title: 'Automated Reporting',
    color: 'var(--accent-green)',
    desc: 'Automate your reporting workflow with NPrinting, scheduled distributions, and intelligent alert systems. Ensure the right insights reach the right people at exactly the right time.',
    features: ['Qlik NPrinting setup & management', 'Scheduled report distribution', 'Pixel-perfect report templates', 'Alert-based notifications', 'Multi-format output (PDF, Excel, HTML)'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Consulting',
    color: 'var(--accent-rose)',
    desc: 'Strategic data consulting that starts with understanding your business challenges. We identify problems, evaluate options, and implement solutions that deliver measurable ROI — not just technical deliverables.',
    features: ['Data strategy & roadmap development', 'Analytics maturity assessment', 'Vendor & platform evaluation', 'Data governance frameworks', 'Change management support'],
  },
  {
    icon: GraduationCap,
    title: 'Training Services',
    color: '#06B6D4',
    desc: `Hands-on training programs designed to empower your team — not create dependency. We build internal capability so your organization can sustain and extend its analytics investment long after we're gone.`,
    features: ['Qlik Sense developer training', 'Data literacy programs', 'Admin & governance training', 'Custom workshop creation', 'On-site & virtual options'],
  },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-page__hero">
        <div className="container">
          <span className="section-label">Our Services</span>
          <h1 className="section-title">
            End-to-End Solutions for{' '}
            <span className="gradient-text">Data-Driven Organizations</span>
          </h1>
          <p className="section-subtitle">
            From strategy to execution, we provide the full spectrum of analytics, BI, and AI services to transform how your business operates.
          </p>
        </div>
      </section>

      <section className="container">
        {services.map((s, i) => (
          <div key={i} className={`services-page__service ${i % 2 === 1 ? 'services-page__service--reverse' : ''}`}>
            <div className="services-page__content">
              <div className="services-page__icon" style={{ '--s-color': s.color }}>
                <s.icon size={28} />
              </div>
              <h2>{s.title}</h2>
              <p className="services-page__desc">{s.desc}</p>
              <ul className="services-page__features">
                {s.features.map((f, j) => (
                  <li key={j}><Check size={16} className="services-page__check" style={{ color: s.color }} /> {f}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary">
                Discuss Your Project <ArrowRight size={16} />
              </Link>
            </div>
            <div className="services-page__visual glass-card">
              <s.icon size={80} strokeWidth={1} style={{ color: s.color, opacity: 0.2 }} />
              <span className="services-page__visual-label" style={{ color: s.color }}>{s.title}</span>
            </div>
          </div>
        ))}
      </section>

      <CTASection />
    </div>
  );
}
