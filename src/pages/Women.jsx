import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import womenProducts from '../data/womenProducts';
import './Women.css';

const categories = [
  'Dresses',
  'Tops',
  'Skirts',
  'Trousers',
  'Jackets',
];

function Women() {
  const [activeCategory, setActiveCategory] = useState('All');

  const [mixedProducts] = useState(() => {
    const shuffled = [...womenProducts];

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

      <main className="women-page">
        <section className="women-hero">
          <div className="women-hero-image">
            <img
              src={womenProducts[1].image}
              alt="ZÉNARA women's contemporary fashion collection"
            />
          </div>

          <div className="women-hero-content">
            <span className="eyebrow">THE WOMEN'S COLLECTION</span>

            <h1>
              Effortless elegance.
              <br />
              Unmistakably you.
            </h1>

            <p>
              Discover considered pieces, modern silhouettes and
              everyday essentials designed to move with you.
            </p>

            <a href="#women-products" className="dark-button">
              Explore the collection
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <section
          className="women-shopping section-padding"
          id="women-products"
        >
          <aside className="women-sidebar">
            <span className="eyebrow">SHOP BY CATEGORY</span>

            <h2>Women's wear</h2>

            <nav className="women-sidebar-navigation">
              <button
                className={activeCategory === 'All' ? 'active' : ''}
                onClick={() => setActiveCategory('All')}
              >
                <span>All</span>
                <span>{womenProducts.length}</span>
              </button>

              {categories.map((category) => {
                const count = womenProducts.filter(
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

          <div className="women-products">
            <div className="women-products-heading">
              <div>
                <span className="eyebrow">THE ZÉNARA EDIT</span>

                <h2>
                  {activeCategory === 'All'
                    ? "Shop women's fashion."
                    : activeCategory}
                </h2>
              </div>

              <span className="women-products-count">
                {filteredProducts.length} products
              </span>
            </div>

            <div className="women-product-grid">
              {filteredProducts.map((product) => (
                <Link
                  to={`/products/${product.slug}`}
                  className="women-product-card"
                  key={product.id}
                >
                  <div className="women-product-image">
                    <img src={product.image} alt={product.name} />

                    {product.label && (
                      <span className="product-label">
                        {product.label}
                      </span>
                    )}
                  </div>

                  <div className="women-product-information">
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

export default Women;