import { Link } from 'react-router-dom';
import { FileText, BookOpen, Video, Download, ArrowRight, Calendar } from 'lucide-react';
import CTASection from '../components/CTASection';
import './ResourcesPage.css';

const blogPosts = [
  { title: '2025 AI/ML Predictions for Analytics', category: 'AI & Data Science', date: 'Feb 2025', desc: 'Our take on the key artificial intelligence and machine learning trends that will shape business analytics in the coming year.' },
  { title: 'Building a Data-Driven Culture: 5 Key Steps', category: 'Data Strategy', date: 'Jan 2025', desc: 'How to transform your organization from gut-feel decision-making to data-driven excellence.' },
  { title: 'Qlik Sense vs Power BI: An Honest Comparison', category: 'BI Platforms', date: 'Dec 2024', desc: 'A fair, experience-based comparison of the two leading BI platforms for mid-market companies.' },
  { title: 'Epicor P21 Reporting Best Practices', category: 'ERP Analytics', date: 'Nov 2024', desc: 'How to get the most out of your Prophet 21 data with custom Qlik-based reporting solutions.' },
  { title: 'The ROI of Custom BI: Real Numbers from Real Projects', category: 'Case Studies', date: 'Oct 2024', desc: 'Three client case studies demonstrating measurable ROI from custom business intelligence solutions.' },
  { title: 'Data Quality: The Hidden Drag on Your Analytics', category: 'Data Strategy', date: 'Sep 2024', desc: 'Why poor data quality costs you more than you think — and practical steps to fix it.' },
];

const resources = [
  { icon: BookOpen, title: 'Analytics Readiness Assessment', type: 'Whitepaper', desc: 'A framework to evaluate your organization\'s analytics maturity and identify high-impact opportunities.' },
  { icon: FileText, title: 'Data Strategy Playbook', type: 'eBook', desc: 'A comprehensive guide to building a data strategy that aligns with your business objectives.' },
  { icon: Video, title: 'Qlik Sense Masterclass', type: 'Webinar Recording', desc: 'On-demand video training covering advanced Qlik Sense development techniques.' },
];

export default function ResourcesPage() {
  return (
    <div className="resources-page">
      <section className="resources-page__hero">
        <div className="container">
          <span className="section-label">Resources</span>
          <h1 className="section-title">
            Insights, Guides, and{' '}
            <span className="gradient-text">Thought Leadership</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Stay ahead with the latest thinking on data strategy, analytics, AI, and BI best practices.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="resources-page__section-header">
          <span className="section-label">Latest Articles</span>
          <h2 className="section-title">From the Blog</h2>
        </div>
        <div className="grid-3 resources-page__blog-grid">
          {blogPosts.map((post, i) => (
            <article key={i} className="glass-card resources-page__post">
              <div className="resources-page__post-meta">
                <span className="resources-page__category">{post.category}</span>
                <span className="resources-page__date"><Calendar size={14} /> {post.date}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <span className="btn-ghost">Read more <ArrowRight size={14} /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="section resources-page__downloads">
        <div className="container">
          <div className="resources-page__section-header">
            <span className="section-label">Premium Resources</span>
            <h2 className="section-title">
              Free Downloads & <span className="gradient-text">On-Demand Content</span>
            </h2>
          </div>
          <div className="grid-3">
            {resources.map((r, i) => (
              <div key={i} className="glass-card resources-page__resource">
                <div className="resources-page__resource-type">
                  <r.icon size={20} />
                  <span>{r.type}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <button className="btn btn-secondary">
                  <Download size={16} /> Download Free
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
