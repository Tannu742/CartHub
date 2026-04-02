import { useShop } from "../store/ShopContext";

export default function OrderSummary() {
  const { cartItems, totals } = useShop();

  return (
    <aside className="summary-card">
      <h3>Order Summary</h3>
      <div className="summary-items">
        {cartItems.map((item) => (
          <div key={item.id} className="summary-line">
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>${item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <div className="summary-line">
        <span>Subtotal</span>
        <span>${totals.subtotal.toFixed(2)}</span>
      </div>
      <div className="summary-line">
        <span>Shipping</span>
        <span>{totals.shipping === 0 ? "Free" : `$${totals.shipping.toFixed(2)}`}</span>
      </div>
      <div className="summary-line">
        <span>Tax</span>
        <span>${totals.tax.toFixed(2)}</span>
      </div>
      <div className="summary-line summary-total">
        <span>Total</span>
        <span>${totals.total.toFixed(2)}</span>
      </div>
    </aside>
  );
}
