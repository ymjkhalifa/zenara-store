
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import products from '../data/products';
import menProducts from '../data/menProducts';
import womenProducts from '../data/womenProducts';
import accessoriesProducts from '../data/accessoriesProducts';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

function ProductDetails() {
const { slug } = useParams();
const { addToCart } = useCart();
const navigate = useNavigate();

const handleGoBack = () => {
  if (window.history.state?.idx > 0) {
    navigate(-1);
  } else {
    navigate('/');
  }
};


const product = [
  ...products,
  ...menProducts,
  ...womenProducts,
  ...accessoriesProducts,
].find((item) => item.slug === slug);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/">Return to homepage</Link>
      </div>
    );
  }

  return (
    <main className="product-details-page">
      <div className="product-details-container">
       <button
  type="button"
  className="back-link"
  onClick={handleGoBack}
>
 <span className="back-arrow">←</span>
  Back to shopping
</button>

        <div className="product-details-layout">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-details-info">
            <span className="product-details-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="product-details-price">
              ₦{product.price.toLocaleString('en-NG')}
            </p>

            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-option">
              <h3>Select size</h3>
              <div className="size-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? 'selected' : ''}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-option">
              <h3>Select colour</h3>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={selectedColor === color ? 'selected' : ''}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <button
  className="add-to-bag-button"
  disabled={!selectedSize || !selectedColor}
  onClick={() => {
    addToCart(product, selectedSize, selectedColor);
    alert('Added to your bag!');
  }}
>
  <ShoppingBag size={18} />
  Add to Bag
</button>

            <p className="product-details-note">
              Select your preferred size and colour before adding this item to your bag.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
