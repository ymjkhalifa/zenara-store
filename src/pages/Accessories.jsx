
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import accessoriesProducts from '../data/accessoriesProducts';
import './Accessories.css';

const categories = ['All', 'Bags', 'Watches', 'Jewellery', 'Eyewear'];

function Accessories() {
  const [activeCategory, setActiveCategory] = useState('All');

  const displayedProducts =
    activeCategory === 'All'
      ? accessoriesProducts
      : accessoriesProducts.filter(
          (product) => product.category === activeCategory
        );

  return (
    <>
      <SiteHeader />

      <main className="accessories-page">
        <section className="accessories-hero">
          <div className="accessories-hero-content">
            <p>THE FINISHING TOUCH</p>
            <h1>Accessories</h1>
            <span>
              The details that define your style. Discover pieces made to
              complete every expression.
            </span>
          </div>
        </section>

        <section className="accessories-shop">
          <div className="accessories-heading">
            <div>
              <p>EXPLORE THE COLLECTION</p>
              <h2>Designed to complete you.</h2>
            </div>
            <span>{displayedProducts.length} Products</span>
          </div>

          <div className="accessories-layout">
            <aside className="accessories-sidebar">
              <h3>Categories</h3>

              <div className="accessories-category-list">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={
                      activeCategory === category ? 'active' : ''
                    }
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    <span>
                      {category === 'All'
                        ? accessoriesProducts.length
                        : accessoriesProducts.filter(
                            (product) => product.category === category
                          ).length}
                    </span>
                  </button>
                ))}
              </div>
            </aside>

            <div className="accessories-products">
              {displayedProducts.map((product) => (
                <Link
                  to={`/products/${product.slug}`}
                  className="accessories-product-card"
                  key={product.id}
                >
                  <div className="accessories-product-image">
                    <img src={product.image} alt={product.name} />
                    <span className="accessories-product-category">
                      {product.category}
                    </span>
                  </div>

                  <div className="accessories-product-info">
                    <div>
                      <h3>{product.name}</h3>
                      <p>₦{product.price.toLocaleString('en-NG')}</p>
                    </div>
                    <ArrowRight size={18} />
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

export default Accessories;
