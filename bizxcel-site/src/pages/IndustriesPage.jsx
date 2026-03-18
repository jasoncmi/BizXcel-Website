import { Link } from 'react-router-dom';
import { Package, Factory, Briefcase, ArrowRight, Check } from 'lucide-react';
import CTASection from '../components/CTASection';
import './IndustriesPage.css';

const industries = [
  {
    icon: Package,
    title: 'Distribution',
    color: 'var(--accent-primary)',
    desc: 'Distributors deal with complex inventory management, multi-channel sales, and thin margins. We build analytics that give you full visibility into your supply chain, customer buying patterns, and operational efficiency.',
    challenges: ['Inventory optimization across warehouses', 'Customer churn & retention analysis', 'Sales rep performance visibility', 'Order-to-cash cycle optimization', 'Vendor scorecard & procurement analytics'],
    stat: '40%',
    statLabel: 'average inventory cost reduction',
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    color: 'var(--accent-gold)',
    desc: 'Manufacturers need real-time production insights, quality control analytics, and demand forecasting. We integrate with ERP systems like Epicor Prophet 21 to surface the data that drives operational excellence.',
    challenges: ['Production efficiency & OEE dashboards', 'Quality control & defect tracking', 'Demand forecasting & planning', 'Supply chain visibility', 'Cost allocation & margin analysis'],
    stat: '25%',
    statLabel: 'improvement in production efficiency',
  },
  {
    icon: Briefcase,
    title: 'Professional Services',
    color: 'var(--accent-secondary)',
    desc: 'Service-based businesses need to track project profitability, resource utilization, and client satisfaction. Our analytics platforms give management teams the visibility they need to scale efficiently.',
    challenges: ['Project profitability tracking', 'Resource utilization dashboards', 'Client satisfaction & NPS analytics', 'Revenue forecasting by service line', 'Time tracking & billing optimization'],
    stat: '3x',
    statLabel: 'faster reporting & decision cycles',
  },
];

export default function IndustriesPage() {
  return (
    <div className="industries-page">
      <section className="industries-page__hero">
        <div className="container">
          <span className="section-label">Industries We Serve</span>
          <h1 className="section-title">
            Deep Expertise Where{' '}
            <span className="gradient-text">It Matters Most</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            We speak your industry's language. Our solutions are built on years of hands-on experience solving real problems in distribution, manufacturing, and professional services.
          </p>
        </div>
      </section>

      <section className="container">
        {industries.map((ind, i) => (
          <div key={i} className="industries-page__industry">
            <div className="industries-page__content">
              <div className="industries-page__icon" style={{ '--i-color': ind.color }}>
                <ind.icon size={28} />
              </div>
              <h2>{ind.title}</h2>
              <p className="industries-page__desc">{ind.desc}</p>
              <h4 className="industries-page__challenges-title">Common Challenges We Solve:</h4>
              <ul className="industries-page__challenges">
                {ind.challenges.map((c, j) => (
                  <li key={j}><Check size={16} style={{ color: ind.color }} /> {c}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary">
                Discuss Your {ind.title} Needs <ArrowRight size={16} />
              </Link>
            </div>
            <div className="industries-page__stat-card glass-card" style={{ '--i-color': ind.color }}>
              <div className="industries-page__stat-value">{ind.stat}</div>
              <div className="industries-page__stat-label">{ind.statLabel}</div>
            </div>
          </div>
        ))}
      </section>

      <CTASection />
    </div>
  );
}
