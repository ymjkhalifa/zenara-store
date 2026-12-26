
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

function Checkout() {
  const { cartItems, subtotal } = useCart();

  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
  });

  const handleChange = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Checkout form is ready. Paystack integration is our next step!');
  };

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h2>Your bag is empty.</h2>
          <Link to="/">Continue shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <Link to="/cart" className="back-link">
          <ArrowLeft size={17} />
          Back to bag
        </Link>

        <div className="checkout-heading">
          <span className="eyebrow">ALMOST YOURS</span>
          <h1>Checkout.</h1>
          <p>Complete your details to place your order.</p>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <section className="checkout-form-section">
              <h2>Contact information</h2>

              <label>
                Full name
                <input
                  type="text"
                  name="fullName"
                  value={customer.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </label>

              <div className="checkout-input-row">
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleChange}
                    placeholder="08012345678"
                    required
                  />
                </label>
              </div>
            </section>

            <section className="checkout-form-section">
              <h2>Delivery information</h2>

              <label>
                Delivery address
                <textarea
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  placeholder="House number, street and area"
                  rows="3"
                  required
                />
              </label>

              <div className="checkout-input-row">
                <label>
                  City
                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="Your city"
                    required
                  />
                </label>

                <label>
                  State
                  <input
                    type="text"
                    name="state"
                    value={customer.state}
                    onChange={handleChange}
                    placeholder="Your state"
                    required
                  />
                </label>
              </div>
            </section>

            <button type="submit" className="place-order-button">
              <Lock size={16} />
              Continue to payment
            </button>

            <p className="checkout-security-note">
              Secure payment powered by Paystack.
            </p>
          </form>

          <aside className="checkout-summary">
            <h2>Your order</h2>

            <div className="checkout-summary-items">
              {cartItems.map((item) => (
                <div
                  className="checkout-summary-item"
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                >
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      {item.selectedSize} / {item.selectedColor}
                    </p>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <strong>
                    ₦{(Number(item.price) * item.quantity).toLocaleString('en-NG')}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Subtotal</span>
              <strong>₦{subtotal.toLocaleString('en-NG')}</strong>
            </div>

            <p className="checkout-delivery-note">
              Delivery fees will be confirmed before payment.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
