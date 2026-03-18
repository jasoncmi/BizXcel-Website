import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "I've worked with BizXcel several times on different projects over the last 15 years. Every time we've worked together, they were able to achieve and surpass our expectations. They are very professional and knowledgeable technically but they have the ability to tie the technology back to the actual business need.",
    name: 'Tom Kavouras',
    title: 'Guardian Capital Group',
    metric: '15 years of partnership',
  },
  {
    quote: 'BizXcel developed a custom BI solution that transformed how we view our business data. The dashboards they built give us real-time visibility into every aspect of our operations. Our decision-making speed has improved dramatically.',
    name: 'Sarah Mitchell',
    title: 'VP of Operations, Distribution Corp',
    metric: '60% faster decisions',
  },
  {
    quote: 'Their Qlik expertise is unmatched. They took our disconnected data sources and created a unified analytics platform that our entire team could use. The training they provided ensured we were self-sufficient from day one.',
    name: 'David Chen',
    title: 'CTO, Manufacturing Solutions Inc.',
    metric: '3x data utilization',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  const next = () => setCurrent(current === testimonials.length - 1 ? 0 : current + 1);

  const t = testimonials[current];

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials__header">
          <span className="section-label">Client Success Stories</span>
          <h2 className="section-title">
            They Truly Care About Helping{' '}
            <span className="gradient-text">You Succeed</span>
          </h2>
        </div>
        <div className="testimonials__card glass-card">
          <Quote size={40} className="testimonials__quote-icon" />
          <blockquote className="testimonials__text">{t.quote}</blockquote>
          <div className="testimonials__footer">
            <div className="testimonials__author">
              <div className="testimonials__avatar">{t.name[0]}</div>
              <div>
                <strong>{t.name}</strong>
                <span>{t.title}</span>
              </div>
            </div>
            <div className="testimonials__metric">
              <span className="testimonials__metric-value">{t.metric}</span>
            </div>
          </div>
          <div className="testimonials__nav">
            <button onClick={prev} aria-label="Previous testimonial"><ChevronLeft size={20} /></button>
            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next testimonial"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
