import { useState } from "react";
import { Link } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";
import { useShop } from "../store/ShopContext";

export default function CheckoutPage() {
  const { cartItems, checkout, clearCart, updateCheckoutSection } = useShop();
  const [placedOrder, setPlacedOrder] = useState(false);

  if (!cartItems.length && !placedOrder) {
    return (
      <section className="empty-state">
        <h2>No items ready for checkout</h2>
        <p>Add products first, then come back to complete payment.</p>
        <Link to="/">Go to shop</Link>
      </section>
    );
  }

  const submitOrder = (event) => {
    event.preventDefault();
    setPlacedOrder(true);
    clearCart();
  };

  if (placedOrder) {
    return (
      <section className="empty-state">
        <h2>Order placed successfully</h2>
        <p>Your payment details were captured in the checkout form flow.</p>
        <Link to="/">Return to storefront</Link>
      </section>
    );
  }

  return (
    <section className="checkout-layout">
      <form className="card-stack" onSubmit={submitOrder}>
        <section className="section-card">
          <p className="eyebrow">Address</p>
          <h2>Shipping information</h2>
          <div className="form-grid">
            <label>
              First name
              <input
                required
                value={checkout.address.firstName}
                onChange={(event) =>
                  updateCheckoutSection("address", { firstName: event.target.value })
                }
              />
            </label>
            <label>
              Last name
              <input
                required
                value={checkout.address.lastName}
                onChange={(event) =>
                  updateCheckoutSection("address", { lastName: event.target.value })
                }
              />
            </label>
            <label>
              Email
              <input
                type="email"
                required
                value={checkout.address.email}
                onChange={(event) =>
                  updateCheckoutSection("address", { email: event.target.value })
                }
              />
            </label>
            <label>
              Phone
              <input
                required
                value={checkout.address.phone}
                onChange={(event) =>
                  updateCheckoutSection("address", { phone: event.target.value })
                }
              />
            </label>
            <label className="full-span">
              Street
              <input
                required
                value={checkout.address.street}
                onChange={(event) =>
                  updateCheckoutSection("address", { street: event.target.value })
                }
              />
            </label>
            <label>
              City
              <input
                required
                value={checkout.address.city}
                onChange={(event) =>
                  updateCheckoutSection("address", { city: event.target.value })
                }
              />
            </label>
            <label>
              State
              <input
                required
                value={checkout.address.state}
                onChange={(event) =>
                  updateCheckoutSection("address", { state: event.target.value })
                }
              />
            </label>
            <label>
              ZIP
              <input
                required
                value={checkout.address.zip}
                onChange={(event) =>
                  updateCheckoutSection("address", { zip: event.target.value })
                }
              />
            </label>
            <label>
              Country
              <input
                required
                value={checkout.address.country}
                onChange={(event) =>
                  updateCheckoutSection("address", { country: event.target.value })
                }
              />
            </label>
          </div>
        </section>

        <section className="section-card">
          <p className="eyebrow">Billing</p>
          <h2>Billing details</h2>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={checkout.billing.sameAsShipping}
              onChange={(event) =>
                updateCheckoutSection("billing", { sameAsShipping: event.target.checked })
              }
            />
            Billing address same as shipping
          </label>
          {!checkout.billing.sameAsShipping && (
            <div className="form-grid">
              <label className="full-span">
                Street
                <input
                  value={checkout.billing.street}
                  onChange={(event) =>
                    updateCheckoutSection("billing", { street: event.target.value })
                  }
                />
              </label>
              <label>
                City
                <input
                  value={checkout.billing.city}
                  onChange={(event) =>
                    updateCheckoutSection("billing", { city: event.target.value })
                  }
                />
              </label>
              <label>
                State
                <input
                  value={checkout.billing.state}
                  onChange={(event) =>
                    updateCheckoutSection("billing", { state: event.target.value })
                  }
                />
              </label>
              <label>
                ZIP
                <input
                  value={checkout.billing.zip}
                  onChange={(event) =>
                    updateCheckoutSection("billing", { zip: event.target.value })
                  }
                />
              </label>
              <label>
                Country
                <input
                  value={checkout.billing.country}
                  onChange={(event) =>
                    updateCheckoutSection("billing", { country: event.target.value })
                  }
                />
              </label>
            </div>
          )}
        </section>

        <section className="section-card">
          <p className="eyebrow">Payment</p>
          <h2>Choose payment method</h2>
          <div className="payment-options">
            <label className="payment-card">
              <input
                type="radio"
                name="payment"
                checked={checkout.payment.method === "card"}
                onChange={() => updateCheckoutSection("payment", { method: "card" })}
              />
              Credit / Debit Card
            </label>
            <label className="payment-card">
              <input
                type="radio"
                name="payment"
                checked={checkout.payment.method === "upi"}
                onChange={() => updateCheckoutSection("payment", { method: "upi" })}
              />
              UPI
            </label>
            <label className="payment-card">
              <input
                type="radio"
                name="payment"
                checked={checkout.payment.method === "cod"}
                onChange={() => updateCheckoutSection("payment", { method: "cod" })}
              />
              Cash on Delivery
            </label>
          </div>

          {checkout.payment.method === "card" && (
            <div className="form-grid">
              <label className="full-span">
                Card holder
                <input
                  required
                  value={checkout.payment.cardName}
                  onChange={(event) =>
                    updateCheckoutSection("payment", { cardName: event.target.value })
                  }
                />
              </label>
              <label className="full-span">
                Card number
                <input
                  required
                  value={checkout.payment.cardNumber}
                  onChange={(event) =>
                    updateCheckoutSection("payment", { cardNumber: event.target.value })
                  }
                />
              </label>
              <label>
                Expiry
                <input
                  required
                  placeholder="MM/YY"
                  value={checkout.payment.expiry}
                  onChange={(event) =>
                    updateCheckoutSection("payment", { expiry: event.target.value })
                  }
                />
              </label>
              <label>
                CVV
                <input
                  required
                  value={checkout.payment.cvv}
                  onChange={(event) =>
                    updateCheckoutSection("payment", { cvv: event.target.value })
                  }
                />
              </label>
            </div>
          )}

          {checkout.payment.method === "upi" && (
            <label>
              UPI ID
              <input
                required
                placeholder="name@bank"
                value={checkout.payment.cardNumber}
                onChange={(event) =>
                  updateCheckoutSection("payment", { cardNumber: event.target.value })
                }
              />
            </label>
          )}

          <button type="submit" className="place-order-button">
            Place order
          </button>
        </section>
      </form>
      <OrderSummary />
    </section>
  );
}
