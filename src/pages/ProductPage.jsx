import { Link, useParams } from "react-router-dom";
import { useShop } from "../store/ShopContext";

export default function ProductPage() {
  const { productId } = useParams();
  const { products, addToCart } = useShop();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <section className="empty-state">
        <h2>Product not found</h2>
        <Link to="/">Return to shop</Link>
      </section>
    );
  }

  return (
    <section className="detail-layout">
      <div className="detail-image-card">
        <img src={product.image} alt={product.name} className="detail-image" />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">
          {product.category} • {product.brand}
        </p>
        <h1>{product.name}</h1>
        <p className="detail-price">${product.price}</p>
        <p>{product.description}</p>
        <div className="pill-row">
          {product.colors.map((color) => (
            <span key={color} className="pill">
              {color}
            </span>
          ))}
        </div>
        <ul className="feature-list">
          {product.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="detail-actions">
          <button type="button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <Link to="/checkout" className="secondary-link">
            Buy now
          </Link>
        </div>
      </div>
    </section>
  );
}
