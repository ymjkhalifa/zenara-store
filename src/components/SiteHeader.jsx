import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <a href="/" className="brand-logo" onClick={closeMenu}>
          ZÉNARA
        </a>

        <nav className={`main-navigation ${menuOpen ? 'nav-open' : ''}`}>
<a href="/#collections" onClick={closeMenu}>Collections</a>
          <Link to="/men" onClick={closeMenu}>Men</Link>
          <Link to="/women" onClick={closeMenu}>Women</Link>
          <Link to="/accessories" onClick={closeMenu}>Accessories</Link>
     <a href="/#story" onClick={closeMenu}>Our Story</a>
        </nav>

        <div className="header-actions">
          <button className="header-icon" aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </button>

     <Link to="/cart" className="header-icon bag-button" aria-label="Shopping bag">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="bag-count">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
