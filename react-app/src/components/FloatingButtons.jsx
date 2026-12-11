import { FACEBOOK, INSTAGRAM, waLink } from '../data/siteData.js';

/* Facebook / Instagram / WhatsApp always visible, bottom-right;
   flush to the right edge on mobile (CSS). First WhatsApp tap goes
   straight to WhatsApp (plain links, no speed-dial step). */
export default function FloatingButtons() {
  return (
    <div className="floating-socials">
      <a href={FACEBOOK} className="float-btn float-fb" target="_blank" rel="noopener" aria-label="Facebook">
        <i className="fab fa-facebook-f" />
      </a>
      <a href={INSTAGRAM} className="float-btn float-ig" target="_blank" rel="noopener" aria-label="Instagram">
        <i className="fab fa-instagram" />
      </a>
      <a href={waLink()} className="float-btn float-wa" target="_blank" rel="noopener" aria-label="WhatsApp">
        <i className="fab fa-whatsapp" />
      </a>
    </div>
  );
}
