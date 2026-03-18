import { ArrowRight, BookOpen, FileText, Download, Calendar, Clock } from 'lucide-react';
import './ResourcesPage.css';

const blogPosts = [
  {
    title: 'Using AI and ML to Predict Top Customers and Outperform the Competition',
    date: 'Jun 30, 2025',
    excerpt: 'In today\'s data-rich environments, turning raw information into actionable insight remains a constant challenge. This post outlines building a machine learning pipeline to predict customer purchasing outcomes.',
    tag: 'AI & Machine Learning',
  },
  {
    title: 'Why Every Business Needs a Data Strategy in 2025 (Big or Small)',
    date: 'Jun 4, 2025',
    excerpt: 'Having a clear data strategy is no longer optional — it\'s a competitive necessity. Data-driven companies outperform in profitability and customer loyalty. Learn what a strong data strategy includes.',
    tag: 'Data Strategy',
  },
  {
    title: '9 Essential Epicor Prophet 21 Documentation Resources',
    date: 'Mar 25, 2025',
    excerpt: 'Epicor Prophet 21 (P21) is a powerful ERP system for distributors. This guide covers the best documentation resources for navigating the system and optimizing workflows.',
    tag: 'ERP & Prophet 21',
  },
];

const resources = [
  { icon: BookOpen, title: 'OMIA & BizXcel — Qlik Journey', type: 'Case Study', desc: 'How OMIA partnered with BizXcel to develop a custom Qlik solution for flexibility, agility and ease of use.' },
  { icon: FileText, title: 'Analytics Readiness Assessment', type: 'Whitepaper', desc: 'A framework to evaluate your organization\'s analytics maturity and identify high-impact opportunities.' },
  { icon: Download, title: 'Data Strategy Playbook', type: 'eBook', desc: 'A comprehensive guide to building a data strategy that aligns with your business objectives.' },
];

export default function ResourcesPage() {
  return (
    <div className="resources-page">
      <section className="resources-page__hero section">
        <div className="container">
          <span className="section-label">Insights & Resources</span>
          <h1 className="section-title">
            Knowledge to <span className="gradient-text">Power Your Decisions</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Expert insights, case studies, and actionable frameworks to help you make stronger decisions with your data.
          </p>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title" style={{ marginBottom: 32 }}>Latest from the Blog</h2>
        <div className="grid-3">
          {blogPosts.map((post, i) => (
            <article key={i} className="glass-card resources-page__blog-card">
              <div className="resources-page__blog-tag">{post.tag}</div>
              <h3>{post.title}</h3>
              <div className="resources-page__blog-meta">
                <Calendar size={14} />
                <span>{post.date}</span>
                <Clock size={14} />
                <span>5 min read</span>
              </div>
              <p>{post.excerpt}</p>
              <a href="https://www.bizxcel.com/blog" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Read on BizXcel.com <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title" style={{ marginBottom: 32 }}>Resources & Frameworks</h2>
        <div className="grid-3">
          {resources.map((r, i) => (
            <div key={i} className="glass-card resources-page__resource-card">
              <r.icon size={28} style={{ color: 'var(--accent-primary)', marginBottom: 16 }} />
              <span className="resources-page__resource-type">{r.type}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
              <button className="btn btn-secondary" style={{ marginTop: 'auto' }}>
                <Download size={16} /> Download
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
