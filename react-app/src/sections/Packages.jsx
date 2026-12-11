import { waLink } from '../data/siteData.js';

const PACKAGES = [
  {
    name: 'Freelance Permit', price: 'Special Offer', popular: true,
    features: ['2 Years Residency', 'No Office Required', 'Bank Account Assistance', 'Quick Processing'],
    cta: 'Get Started', wa: "I'm interested in Freelance Permit", btnClass: 'btn-outline-light full-width',
  },
  {
    name: 'Business Setup', price: 'From AED 12k', popular: false,
    features: ['Trade License', 'Office Ejari Assistance', '1 Permit Allocation', 'PRO Support'],
    cta: 'Enquire Now', wa: "I'm interested in Business Setup", btnClass: 'btn-primary full-width',
  },
];

export default function Packages() {
  return (
    <section id="packages" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Popular Packages</h2>
          <p>Best value deals for business and residency.</p>
        </div>
        <div className="packages-grid">
          {PACKAGES.map((p) => (
            <div key={p.name} className={`package-card${p.popular ? ' popular' : ''}`}>
              {p.popular && <div className="tag">Best Seller</div>}
              <div className="package-header">
                <h3>{p.name}</h3>
                <span className="price">{p.price}</span>
              </div>
              <ul className="package-features">
                {p.features.map((f) => (
                  <li key={f}><i className="fas fa-check" /> {f}</li>
                ))}
              </ul>
              <a href={waLink(p.wa)} className={p.btnClass}>{p.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
