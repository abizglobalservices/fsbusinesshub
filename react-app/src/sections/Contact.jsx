import { useRef, useState } from 'react';
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY, waLink } from '../data/siteData.js';

const DETAILS = [
  ['fas fa-map-marker-alt', 'Our Office', ADDRESS],
  ['fas fa-phone', 'WhatsApp / Phone', PHONE_DISPLAY],
  ['fas fa-envelope', 'Email', EMAIL],
  ['fas fa-clock', 'Working Hours', 'Always Open (24/7)'],
];
const SERVICE_OPTIONS = [
  'Freelance Permit', 'Business Setup', 'Country Visa', 'Office Ejari',
  'PRO Services', 'Local Sponsor', 'Typing Services', 'Other',
];

/* Contact info + form. Same fields and same behaviour as before:
   AJAX POST to contact.php with a success/failure popup. (contact.php
   does not run on GitHub Pages, exactly as on the current live site.) */
export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [popup, setPopup] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    setSending(true);
    try {
      const response = await fetch('contact.php', { method: 'POST', body: new FormData(form) });
      const result = await response.json();
      if (result.success) {
        setPopup({
          success: true, title: 'Message Sent! 🎉',
          msg: result.message || 'Your message has been sent! We will contact you shortly.',
        });
        form.reset();
      } else {
        setPopup({
          success: false, title: 'Sending Failed',
          msg: result.message || 'Something went wrong. Please try again or WhatsApp us directly.',
        });
      }
    } catch {
      setPopup({
        success: false, title: 'Network Error',
        msg: 'Could not connect to server. Please check your internet connection and try again.',
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact-form" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Fill out the form below and our team will get back to you within 24 hours.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Contact Information</h3>
            <p>Reach out to us through any of these channels or fill out the form.</p>
            {DETAILS.map(([icon, title, value]) => (
              <div className="contact-detail" key={title}>
                <div className="contact-icon"><i className={icon} /></div>
                <div><h4>{title}</h4><p>{value}</p></div>
              </div>
            ))}
            <div className="contact-socials">
              <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
            </div>
          </div>

          <div className="contact-form-card">
            <form id="contactForm" ref={formRef} onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactName">Full Name</label>
                  <input type="text" id="contactName" name="name" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contactEmail">Email Address</label>
                  <input type="email" id="contactEmail" name="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactPhone">Phone Number</label>
                  <input type="tel" id="contactPhone" name="phone" placeholder="+971 XX XXX XXXX" />
                </div>
                <div className="form-group">
                  <label htmlFor="contactService">Service Interested In</label>
                  <select id="contactService" name="service" defaultValue="">
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea id="contactMessage" name="message" rows="5" placeholder="Tell us about your requirements..." />
              </div>
              <button type="submit" className="btn-primary full-width" id="contactSubmitBtn" disabled={sending}>
                {sending
                  ? <><i className="fas fa-spinner fa-spin" /> Sending...</>
                  : <><i className="fas fa-paper-plane" /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>

      {popup && (
        <div
          className="form-popup-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setPopup(null); }}
        >
          <div
            className="form-popup-box"
            style={{ borderTop: `5px solid ${popup.success ? '#00b894' : '#e74c3c'}` }}
          >
            <div className="form-popup-icon">{popup.success ? '✅' : '❌'}</div>
            <h3 className="form-popup-title">{popup.title}</h3>
            <p className="form-popup-msg">{popup.msg}</p>
            <button type="button" className="form-popup-ok" onClick={() => setPopup(null)}>OK</button>
          </div>
        </div>
      )}
    </section>
  );
}
