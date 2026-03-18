import { useEffect, useState, useRef } from 'react';
import { TrendingUp, Users, Award, Globe } from 'lucide-react';
import './ImpactMetrics.css';

const metrics = [
  { icon: TrendingUp, value: 20, suffix: '+', label: 'Years of Excellence', color: 'var(--accent-primary)' },
  { icon: Users, value: 500, suffix: '+', label: 'Projects Delivered', color: 'var(--accent-secondary)' },
  { icon: Award, value: 20, suffix: '+', label: 'Years Client Loyalty', color: 'var(--accent-gold)' },
  { icon: Globe, value: 25, suffix: '+', label: 'Years Consulting', color: 'var(--accent-green)' },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function ImpactMetrics() {
  return (
    <section className="metrics section">
      <div className="container">
        <div className="metrics__header">
          <span className="section-label">Impact by the Numbers</span>
          <h2 className="section-title">
            Proven Results That <span className="gradient-text">Speak for Themselves</span>
          </h2>
        </div>
        <div className="grid-4 metrics__grid">
          {metrics.map((m, i) => (
            <div key={i} className="metrics__card" style={{ '--card-color': m.color }}>
              <div className="metrics__icon">
                <m.icon size={28} />
              </div>
              <div className="metrics__value">
                <Counter target={m.value} suffix={m.suffix} />
              </div>
              <div className="metrics__label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
