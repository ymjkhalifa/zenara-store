
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const {
    cartItems,
    subtotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          Continue shopping
        </Link>

        <div className="cart-heading">
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Shopping bag.</h1>
          <p>{cartItems.length} different item(s) in your bag</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your bag is empty.</h2>
            <p>Discover something you'll love.</p>
            <Link to="/" className="cart-shop-button">
              Explore collections
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <article
                  className="cart-item"
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                >
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-info">
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>

                    <p>Size: {item.selectedSize}</p>
                    <p>Colour: {item.selectedColor}</p>

                    <strong>
                      ₦{Number(item.price).toLocaleString('en-NG')}
                    </strong>

                    <div className="cart-item-bottom">
                      <div className="quantity-control">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity === 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() =>
                          removeFromCart(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order summary</h2>

              <div className="summary-line">
                <span>Subtotal</span>
                <strong>
                  ₦{subtotal.toLocaleString('en-NG')}
                </strong>
              </div>

              <p>Shipping and delivery costs will be calculated at checkout.</p>

              <Link to="/checkout" className="checkout-button">
  Proceed to checkout
</Link>

              <Link to="/" className="continue-shopping">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
