import { Users, Award, Heart, Lightbulb, BarChart3 } from 'lucide-react';
import CTASection from '../components/CTASection';
import './AboutPage.css';

const values = [
  { icon: Heart, title: 'Obsessed with Solutions', desc: 'We don\'t just build software. We obsess over finding the right solution to your specific challenge.' },
  { icon: Users, title: 'Consultants First', desc: 'We lead with business understanding, not tool names. Technology is the vehicle — your success is the destination.' },
  { icon: Lightbulb, title: 'Empowerment over Dependency', desc: 'We train your teams, document everything, and build solutions your people can maintain and extend.' },
  { icon: Award, title: 'Excellence in Delivery', desc: '15+ years of on-time, on-budget projects. We measure our success by the ROI we deliver to your business.' },
];

const partners = [
  { name: 'Qlik', desc: 'Certified Qlik Partner — Sense, QlikView, NPrinting, and GeoAnalytics expertise.' },
  { name: 'Epicor', desc: 'Epicor Prophet 21 data specialists — ERP analytics, reporting, and integration.' },
  { name: 'Microsoft', desc: 'SQL Server, Power BI, Azure — full Microsoft data stack proficiency.' },
  { name: 'AWS', desc: 'Cloud-native data solutions on Amazon Web Services.' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-page__hero">
        <div className="container">
          <span className="section-label">About BizXcel</span>
          <h1 className="section-title">
            We Thrive on Solving{' '}
            <span className="gradient-text">Complex Problems</span>
          </h1>
          <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            BizXcel is an analytics and software development firm obsessed with making technology simpler, smarter, and less painful for businesses that compete on data.
          </p>
        </div>
      </section>

      <section className="section about-page__story">
        <div className="container">
          <div className="about-page__story-grid">
            <div>
              <h2>Our Story</h2>
              <p>
                Founded over 15 years ago, BizXcel started with a simple belief: technology should solve business problems, not create new ones.
              </p>
              <p>
                Today, we partner with mid-market companies across distribution, manufacturing, and professional services to turn their data into their greatest competitive advantage. From custom Qlik dashboards to AI-powered predictions, every solution we build is designed to deliver measurable ROI.
              </p>
              <p>
                We're not a massive consulting firm that treats you like a number. We're a team of dedicated experts who genuinely care about your success — and have 15+ years of results to prove it.
              </p>
            </div>
            <div className="about-page__story-visual glass-card">
              <BarChart3 size={100} strokeWidth={0.8} className="about-page__story-icon" />
              <div className="about-page__story-stat">15+</div>
              <div className="about-page__story-stat-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-page__values">
        <div className="container">
          <div className="about-page__section-header">
            <span className="section-label">Our Values</span>
            <h2 className="section-title">What Drives Everything We Do</h2>
          </div>
          <div className="grid-4">
            {values.map((v, i) => (
              <div key={i} className="glass-card about-page__value">
                <v.icon size={28} className="about-page__value-icon" />
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-page__partners">
        <div className="container">
          <div className="about-page__section-header">
            <span className="section-label">Technology Partnerships</span>
            <h2 className="section-title">
              Our <span className="gradient-text">Partner Ecosystem</span>
            </h2>
            <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              We maintain certified partnerships with industry-leading technology vendors to ensure our solutions are built on proven, enterprise-grade platforms.
            </p>
          </div>
          <div className="grid-4">
            {partners.map((p, i) => (
              <div key={i} className="glass-card about-page__partner">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
