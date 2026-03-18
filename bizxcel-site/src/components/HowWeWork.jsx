import { Search, BarChart3, Palette, Rocket, RefreshCw } from 'lucide-react';
import './HowWeWork.css';

const steps = [
  { icon: Search, title: 'Discover', desc: 'Deep-dive into your data challenges, business goals, and current systems.' },
  { icon: BarChart3, title: 'Analyze', desc: 'Assess your data landscape, identify gaps, and map opportunities.' },
  { icon: Palette, title: 'Design', desc: 'Architect custom solutions aligned with your specific business needs.' },
  { icon: Rocket, title: 'Implement', desc: 'Build, test, and deploy solutions with minimal disruption to operations.' },
  { icon: RefreshCw, title: 'Optimize', desc: 'Continuously refine, train your team, and unlock new value from data.' },
];

export default function HowWeWork() {
  return (
    <section className="how-we-work section" id="process">
      <div className="container">
        <div className="how-we-work__header">
          <span className="section-label">How We Work</span>
          <h2 className="section-title">
            A Proven Process for <span className="gradient-text">Measurable Results</span>
          </h2>
          <p className="section-subtitle">
            Our structured engagement model reduces risk and ensures every project delivers real business value from day one.
          </p>
        </div>
        <div className="how-we-work__steps">
          {steps.map((step, i) => (
            <div key={i} className="how-we-work__step">
              <div className="how-we-work__number">{String(i + 1).padStart(2, '0')}</div>
              <div className="how-we-work__icon-wrap">
                <step.icon size={24} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {i < steps.length - 1 && <div className="how-we-work__connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
