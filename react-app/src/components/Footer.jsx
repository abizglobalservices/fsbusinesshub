import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY } from '../data/siteData.js';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>FS Business Hub</h4>
            <p>Your one-stop solution for all business and travel needs in the UAE. Committed to excellence and customer satisfaction.</p>
            <div className="social-links">
              <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#why-us">Why Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Business Setup</a></li>
              <li><a href="#visa-services">Permit Services</a></li>
              <li><a href="#services">PRO Services</a></li>
              <li><a href="#packages">Travel Packages</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-info">
              <li><i className="fas fa-map-marker-alt" /> {ADDRESS}</li>
              <li><i className="fas fa-phone" /> {PHONE_DISPLAY}</li>
              <li><i className="fas fa-envelope" /> {EMAIL}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 FS Business Hub. All rights reserved.</p>
          <p className="footer-credit">
            Design and Developed by{' '}
            <a href="https://abizglobalservices.com" target="_blank" rel="noopener">Abiz Global Services</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
