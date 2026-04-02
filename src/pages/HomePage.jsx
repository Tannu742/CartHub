import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useShop } from "../store/ShopContext";

export default function HomePage() {
  const { products } = useShop();
  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    price: 250,
    query: "",
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        filters.category === "All" || product.category === filters.category;
      const brandMatch = filters.brand === "All" || product.brand === filters.brand;
      const priceMatch = product.price <= filters.price;
      const queryMatch =
        product.name.toLowerCase().includes(filters.query.toLowerCase()) ||
        product.category.toLowerCase().includes(filters.query.toLowerCase());

      return categoryMatch && brandMatch && priceMatch && queryMatch;
    });
  }, [filters, products]);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products]
  );

  const brands = useMemo(
    () => ["All", ...new Set(products.map((product) => product.brand))],
    [products]
  );

  return (
    <section className="page-grid">
      <div className="hero-card">Build a Modern E-Commerce Experience with React
        <p className="eyebrow"></p>
        <h1>Build e-commerce storefront with routing and checkout flow.</h1>
        <p>
          This platform includes advanced product listings, smart filtering, detailed product pages, a dynamic shopping cart, and a secure checkout system with billing and payment integration
        </p>
      </div>

      <div className="catalog-layout">
        <aside className="filter-panel">
          <h3>Filters</h3>
          <label>
            Search
            <input
              type="text"
              placeholder="Search products"
              value={filters.query}
              onChange={(event) => setFilters({ ...filters, query: event.target.value })}
            />
          </label>
          <label>
            Category
            <select
              value={filters.category}
              onChange={(event) => setFilters({ ...filters, category: event.target.value })}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label>
            Brand
            <select
              value={filters.brand}
              onChange={(event) => setFilters({ ...filters, brand: event.target.value })}
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>
          <label>
            Max price: ${filters.price}
            <input
              type="range"
              min="25"
              max="250"
              step="5"
              value={filters.price}
              onChange={(event) =>
                setFilters({ ...filters, price: Number(event.target.value) })
              }
            />
          </label>
        </aside>

        <div className="catalog-content">
          <div className="catalog-head">
            <div>
              <p className="eyebrow">Product Listing</p>
              <h2>{filteredProducts.length} products available</h2>
            </div>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
