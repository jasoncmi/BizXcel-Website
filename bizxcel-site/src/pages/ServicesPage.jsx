import { Link } from 'react-router-dom';
import { Code2, Brain, Settings, FileBarChart, HeadphonesIcon, GraduationCap, Terminal, Layers, ArrowRight, CheckCircle } from 'lucide-react';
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
    desc: `Our team builds machine learning pipelines and AI-powered analytics to predict outcomes, identify trends, and give you a competitive edge. From customer prediction models to automated insight generation, we turn your data into foresight.`,
    features: ['Predictive customer analytics', 'Machine learning pipelines', 'AI-powered business insights', 'Automated pattern detection', 'Data science consulting'],
  },
  {
    icon: Settings,
    title: 'Qlik Administration',
    color: 'var(--accent-gold)',
    desc: `As a Qlik partner since 2009, we provide expert administration, optimization, and migrations for Qlik Sense and QlikView environments. Keep your analytics platform running at peak performance.`,
    features: ['Qlik Sense & QlikView administration', 'Performance optimization & tuning', 'Cloud migration & hybrid setups', 'Security & governance configuration', 'Environment health monitoring'],
  },
  {
    icon: FileBarChart,
    title: 'Automated Reporting',
    color: 'var(--accent-green)',
    desc: `Leverage NPrinting, Qalyptus, and custom automation to deliver the right reports to the right people at the right time. Eliminate manual reporting so your team can focus on analysis.`,
    features: ['NPrinting setup & management', 'Qalyptus implementation', 'Scheduled report distribution', 'Custom report templates', 'Email & portal delivery'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert Consulting',
    color: 'var(--accent-rose)',
    desc: `Find the problem, build options, solve the problem. Our consultants help isolate challenges, figure out the right solutions, and build next steps — all through a collaborative process that keeps everyone aligned.`,
    features: ['Problem identification & root cause analysis', 'Stakeholder alignment workshops', 'Solution architecture & planning', 'Business process optimization', 'Virtual analyst / data scientist services'],
  },
  {
    icon: GraduationCap,
    title: 'Training Services',
    color: '#0891B2',
    desc: `Hands-on training programs designed to empower your team toward self-sufficiency — not create dependency. Whether your goal is self-serving data analysis or deep technical expertise, we build your internal capability.`,
    features: ['Qlik Sense developer training', 'Data literacy programs', 'Admin & governance training', 'Custom workshop creation', 'On-site & virtual options'],
  },
  {
    icon: Terminal,
    title: 'Custom Programming',
    color: '#0E7490',
    desc: `When "out of the box" doesn't solve your problems, we create fully custom solutions with C#, Java, Python, JavaScript, SQL, and more. The realm of possibility is endless to build the right solution.`,
    features: ['Custom C# & .NET applications', 'Python data automation', 'JavaScript web solutions', 'SQL optimization & stored procedures', 'System integration scripting'],
  },
  {
    icon: Layers,
    title: 'Data Blending',
    color: '#6D28D9',
    desc: `Combine data from multiple disparate sources and systems to create unified, actionable views. We help you break down data silos so your organization can see the complete picture.`,
    features: ['Multi-source data integration', 'Data warehouse & lake design', 'Cross-system data mapping', 'Real-time & batch data blending', 'Data quality & cleansing'],
  },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-page__hero section">
        <div className="container">
          <span className="section-label">What We Do</span>
          <h1 className="section-title">
            Increase Productivity. Improve Efficiency.{' '}
            <span className="gradient-text">Reduce Costs.</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: 700, margin: '0 auto' }}>
            At BizXcel™, we simplify the most complex challenges. Technology improves operations and makes business better. We implement and build solutions that amplify a company's uniqueness.
          </p>
        </div>
      </section>

      <section className="section container">
        {services.map((s, i) => (
          <div key={i} className={`services-page__detail ${i % 2 !== 0 ? 'services-page__detail--reverse' : ''}`}>
            <div className="services-page__detail-content">
              <div className="services-page__detail-icon" style={{ '--svc-color': s.color }}>
                <s.icon size={28} />
              </div>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
              <ul className="services-page__features">
                {s.features.map((f, fi) => (
                  <li key={fi}>
                    <CheckCircle size={16} style={{ color: s.color, flexShrink: 0 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: 16 }}>
                Get Started <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
