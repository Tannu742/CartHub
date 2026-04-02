import { Link } from "react-router-dom";
import { useShop } from "../store/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart } = useShop();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>
      <div className="product-copy">
        <p className="eyebrow">
          {product.category} • {product.brand}
        </p>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.name}
        </Link>
        <p className="product-meta">Rating {product.rating} / 5</p>
        <div className="product-footer">
          <strong>${product.price}</strong>
          <button type="button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
