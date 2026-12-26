
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import menProducts from '../data/menProducts';
import './Men.css';

const categories = [
  'Hoodies',
  'Shirts',
  'T-Shirts',
  'Trousers',
  'Suits',
  'Jackets',
];

function Men() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [mixedProducts] = useState(() => {
  const shuffled = [...menProducts];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
});

  const filteredProducts =
  activeCategory === 'All'
    ? mixedProducts
    : mixedProducts.filter(
        (product) => product.category === activeCategory
      );

  return (
    <>
      <SiteHeader />

      <main className="men-page">
        <section className="men-hero">
          <div className="men-hero-image">
            <img
              src="/images/men-collection-hero.png"
              alt="ZÉNARA men's contemporary fashion collection"
            />
          </div>

          <div className="men-hero-content">
            <span className="eyebrow">THE MEN'S COLLECTION</span>
            <h1>
              Modern essentials.
              <br />
              Distinctive expression.
            </h1>
            <p>
              From everyday essentials to refined tailoring,
              discover contemporary style designed for every occasion.
            </p>
            <a href="#men-products" className="dark-button">
              Explore the collection
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <section
          className="men-shopping section-padding"
          id="men-products"
        >
          <aside className="men-sidebar">
            <span className="eyebrow">SHOP BY CATEGORY</span>

            <h2>Men's wear</h2>

            <nav className="men-sidebar-navigation">
              <button
                className={activeCategory === 'All' ? 'active' : ''}
                onClick={() => setActiveCategory('All')}
              >
                <span>All</span>
                <span>{menProducts.length}</span>
              </button>

              {categories.map((category) => {
                const count = menProducts.filter(
                  (product) => product.category === category
                ).length;

                return (
                  <button
                    key={category}
                    className={
                      activeCategory === category ? 'active' : ''
                    }
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span>{count}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="men-products">
            <div className="men-products-heading">
              <div>
                <span className="eyebrow">THE ZÉNARA EDIT</span>
                <h2>
                  {activeCategory === 'All'
                    ? "Shop men's fashion."
                    : activeCategory}
                </h2>
              </div>

              <span className="men-products-count">
                {filteredProducts.length} products
              </span>
            </div>

            <div className="men-product-grid">
              {filteredProducts.map((product) => (
                <Link
                  to={`/products/${product.slug}`}
                  className="men-product-card"
                  key={product.id}
                >
                  <div className="men-product-image">
                    <img src={product.image} alt={product.name} />

                    {product.label && (
                      <span className="product-label">
                        {product.label}
                      </span>
                    )}
                  </div>

                  <div className="men-product-information">
                    <div>
                      <h3>{product.name}</h3>
                      <p>{product.category}</p>
                    </div>

                    <span>
                      ₦{product.price.toLocaleString('en-NG')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

export default Men;
