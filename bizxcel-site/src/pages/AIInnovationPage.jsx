import { Link } from 'react-router-dom';
import { Brain, Cpu, TrendingUp, Eye, Zap, Shield, ArrowRight, Sparkles } from 'lucide-react';
import CTASection from '../components/CTASection';
import './AIInnovationPage.css';

const useCases = [
  { icon: TrendingUp, title: 'Predictive Analytics', desc: 'Forecast demand, revenue, and market trends before they happen. Make proactive decisions instead of reactive ones.' },
  { icon: Eye, title: 'Customer Intelligence', desc: 'Deep-dive into buying patterns, churn risk, and lifetime value to optimize your customer strategy.' },
  { icon: Cpu, title: 'Process Automation', desc: 'Automate data pipelines, report generation, and routine analytics tasks to free your team for high-value work.' },
  { icon: Shield, title: 'Anomaly Detection', desc: 'Automatically identify outliers, fraud patterns, and data quality issues in real-time.' },
  { icon: Zap, title: 'Intelligent Reporting', desc: 'AI-enhanced dashboards that surface the insights that matter most, with natural language summaries.' },
  { icon: Brain, title: 'Machine Learning Models', desc: 'Custom ML models trained on your business data for classification, clustering, and optimization.' },
];

const framework = [
  { phase: '01', title: 'Assess', desc: 'Evaluate your data maturity, identify AI-ready processes, and prioritize opportunities by ROI potential.' },
  { phase: '02', title: 'Pilot', desc: 'Build a proof-of-concept on your highest-impact use case. Validate results with real data before scaling.' },
  { phase: '03', title: 'Scale', desc: 'Deploy production-ready models with monitoring, retraining pipelines, and governance frameworks.' },
  { phase: '04', title: 'Optimize', desc: 'Continuously measure performance, refine models, and expand AI capabilities across the organization.' },
];

export default function AIInnovationPage() {
  return (
    <div className="ai-page">
      <section className="ai-page__hero">
        <div className="container">
          <div className="ai-page__badge">
            <Sparkles size={14} />
            <span>AI & Innovation</span>
          </div>
          <h1 className="section-title">
            AI Isn't the Future.{' '}
            <span className="gradient-text">It's Your Advantage Today.</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            We bring practical, ROI-driven AI capabilities to businesses that compete on data. No hype — just measurable outcomes.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="ai-page__section-header">
          <span className="section-label">AI Use Cases</span>
          <h2 className="section-title">Practical AI That Moves the Needle</h2>
        </div>
        <div className="grid-3">
          {useCases.map((uc, i) => (
            <div key={i} className="glass-card ai-page__usecase">
              <uc.icon size={28} className="ai-page__usecase-icon" />
              <h3>{uc.title}</h3>
              <p>{uc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section ai-page__framework">
        <div className="container">
          <div className="ai-page__section-header">
            <span className="section-label">The BizXcel Data Maturity Framework™</span>
            <h2 className="section-title">
              From Data Chaos to <span className="gradient-text">AI-Powered Decisions</span>
            </h2>
            <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              Our proprietary framework guides organizations through every stage of AI adoption — from initial assessment to full-scale deployment.
            </p>
          </div>
          <div className="ai-page__phases">
            {framework.map((f, i) => (
              <div key={i} className="ai-page__phase glass-card">
                <span className="ai-page__phase-num">{f.phase}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
