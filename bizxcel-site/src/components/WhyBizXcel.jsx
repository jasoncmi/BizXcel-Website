import { Check, X } from 'lucide-react';
import './WhyBizXcel.css';

const comparisons = [
  { feature: 'Customized to your business', bx: true, spreadsheet: false, generic: false },
  { feature: 'Real-time data insights', bx: true, spreadsheet: false, generic: true },
  { feature: 'ERP integration (P21, Qlik)', bx: true, spreadsheet: false, generic: false },
  { feature: 'AI & predictive analytics', bx: true, spreadsheet: false, generic: false },
  { feature: 'Team training included', bx: true, spreadsheet: false, generic: false },
  { feature: 'Ongoing support & optimization', bx: true, spreadsheet: false, generic: true },
  { feature: 'Fast time-to-value', bx: true, spreadsheet: true, generic: false },
  { feature: 'Scales with your business', bx: true, spreadsheet: false, generic: true },
];

export default function WhyBizXcel() {
  return (
    <section className="why section" id="why">
      <div className="container">
        <div className="why__header">
          <span className="section-label">Why BizXcel</span>
          <h2 className="section-title">
            Not All Analytics Solutions Are{' '}
            <span className="gradient-text">Created Equal</span>
          </h2>
          <p className="section-subtitle">
            See how BizXcel compares to common alternatives businesses settle for.
          </p>
        </div>
        <div className="why__table-wrap glass-card">
          <table className="why__table">
            <thead>
              <tr>
                <th>Feature</th>
                <th className="why__col-bad">Spreadsheets</th>
                <th className="why__col-bad">Generic BI Tools</th>
                <th className="why__col-good">BizXcel™</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((c, i) => (
                <tr key={i}>
                  <td>{c.feature}</td>
                  <td className="why__cell">
                    {c.spreadsheet ? <Check size={18} className="why__check" /> : <X size={18} className="why__x" />}
                  </td>
                  <td className="why__cell">
                    {c.generic ? <Check size={18} className="why__check" /> : <X size={18} className="why__x" />}
                  </td>
                  <td className="why__cell">
                    <Check size={18} className="why__check why__check--gold" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
