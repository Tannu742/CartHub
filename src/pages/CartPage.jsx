import { Link } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";
import { useShop } from "../store/ShopContext";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useShop();

  if (!cartItems.length) {
    return (
      <section className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add products from the shop page to continue.</p>
        <Link to="/">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="checkout-layout">
      <div className="card-stack">
        <div className="section-card">
          <p className="eyebrow">Shopping Cart</p>
          <h1>Review your selected items</h1>
          <div className="cart-list">
            {cartItems.map((item) => (
              <article key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-item-copy">
                  <h3>{item.name}</h3>
                  <p>
                    {item.category} • ${item.price}
                  </p>
                </div>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                />
                <button type="button" className="text-button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
          <Link to="/checkout" className="cta-link">
            Continue to checkout
          </Link>
        </div>
      </div>
      <OrderSummary />
    </section>
  );
}
