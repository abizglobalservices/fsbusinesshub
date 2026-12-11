import { waLink } from '../data/siteData.js';

export default function Cta() {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>Ready to Start Your Journey?</h2>
        <p>Contact us today for a free consultation with our experts.</p>
        <a href={waLink()} className="btn-primary btn-large">
          <i className="fab fa-whatsapp" /> Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
