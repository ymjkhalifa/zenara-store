
import { ArrowUpRight } from 'lucide-react';
function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="/" className="footer-logo">ZÉNARA</a>
          <p>Rooted in culture.<br />Made for the world.</p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <a href="#collections">Collections</a>
          <a href="#new-arrivals">New arrivals</a>
          <a href="#men">Men</a>
          <a href="#women">Women</a>
        </div>

        <div className="footer-column">
          <h4>HELP</h4>
          <a href="#contact">Contact us</a>
          <a href="#delivery">Delivery information</a>
          <a href="#returns">Returns and exchanges</a>
          <a href="#faq">FAQs</a>
        </div>

        <div className="footer-column">
          <h4>FOLLOW ZÉNARA</h4>
          <a href="#instagram">Instagram <ArrowUpRight size={14} /></a>
          <a href="#facebook">Facebook <ArrowUpRight size={14} /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ZÉNARA. All rights reserved.</p>
        <p>Designed with intention.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
