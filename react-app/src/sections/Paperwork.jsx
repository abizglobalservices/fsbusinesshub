import paperworkPoster from '../assets/paperwork-poster.webp';
import { waLink } from '../data/siteData.js';

export default function Paperwork() {
  return (
    <section className="paperwork-section" id="paperwork">
      <div className="container">
        <div className="paperwork-card">
          <div className="paperwork-image">
            <img
              src={paperworkPoster} width="800" height="1004"
              alt="Too much paperwork? Let us handle it for you. Start your business in the UAE. Simple. Fast. Stress-free."
              loading="lazy" decoding="async"
            />
          </div>
          <div className="paperwork-content">
            <h2>Too much paperwork slowing you down?</h2>
            <p>Let us handle the heavy lifting. Start your business in the UAE, simple, fast, and stress-free.</p>
            <p>Focus on growing your vision while we take care of the details.</p>
            <p>Reach out today and get started with confidence.</p>
            <a href={waLink("I'm interested in starting my business in the UAE")} className="modern-btn-primary">
              <i className="fab fa-whatsapp" /> Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
