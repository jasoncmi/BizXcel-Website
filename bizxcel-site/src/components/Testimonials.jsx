import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    text: `I've worked with BizXcel several times on different projects over the last 15 years. Every time we've worked together, they were able to achieve and surpass our expectations. They are very professional and knowledgeable technically but they have the ability to tie the technology back to the actual business need. Everyone that I've worked with at BizXcel has been pleasant, attentive and easy to talk to.`,
    author: 'Tom Kavouras',
    role: 'Guardian Capital Group',
    initials: 'TK',
    metric: '15+ Years Partnership',
  },
  {
    text: `OMIA hired BizXcel to develop a custom solution that allows for flexibility, agility and ease of use. The BizXcel team understood our needs and delivered a solution that exceeded our expectations, transforming how we analyze and act on our data.`,
    author: 'OMIA Leadership',
    role: 'OMIA',
    initials: 'OM',
    metric: 'Custom Qlik Solution',
  },
  {
    text: `What differentiates BizXcel from other consulting firms is that they treat each client as a true partnership and spend time upfront to deeply understand your organization, goals, challenges, the need for a solution today and in the future.`,
    author: 'BizXcel Client',
    role: 'Manufacturing Industry',
    initials: 'BC',
    metric: '20+ Year Client Loyalty',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];
  const prev = () => setIdx(i => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx(i => (i + 1) % testimonials.length);

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials__header">
          <span className="section-label">Client Stories</span>
          <h2 className="section-title">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
        </div>
        <div className="testimonials__card">
          <Quote size={40} className="testimonials__quote-icon" />
          <p className="testimonials__text">{t.text}</p>
          <div className="testimonials__footer">
            <div className="testimonials__author">
              <div className="testimonials__avatar">{t.initials}</div>
              <div>
                <strong>{t.author}</strong>
                <span>{t.role}</span>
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
                  className={`testimonials__dot ${i === idx ? 'testimonials__dot--active' : ''}`}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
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
