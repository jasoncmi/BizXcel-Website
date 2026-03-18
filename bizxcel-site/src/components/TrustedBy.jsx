import './TrustedBy.css';

const partners = [
  { name: 'Qlik', text: 'Qlik' },
  { name: 'Epicor', text: 'Epicor' },
  { name: 'Microsoft', text: 'Microsoft' },
  { name: 'SQL Server', text: 'SQL Server' },
  { name: 'Power BI', text: 'Power BI' },
  { name: 'AWS', text: 'AWS' },
  { name: 'Azure', text: 'Azure' },
  { name: 'Snowflake', text: 'Snowflake' },
];

export default function TrustedBy() {
  return (
    <section className="trusted">
      <div className="container">
        <p className="trusted__label">Trusted by industry leaders and technology partners</p>
        <div className="trusted__track">
          <div className="trusted__scroll">
            {[...partners, ...partners].map((p, i) => (
              <div key={i} className="trusted__logo">
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
