import { useState } from "react";
import { useShop } from "../store/ShopContext";

const emptyForm = {
  name: "",
  category: "",
  brand: "",
  price: "",
  rating: "",
  colors: "",
  image: "",
  description: "",
  features: "",
};

function toFormState(product) {
  return {
    name: product.name,
    category: product.category,
    brand: product.brand,
    price: String(product.price),
    rating: String(product.rating),
    colors: product.colors.join(", "),
    image: product.image,
    description: product.description,
    features: product.features.join(", "),
  };
}

function normalizeProduct(form) {
  return {
    name: form.name.trim(),
    category: form.category.trim(),
    brand: form.brand.trim(),
    price: Number(form.price),
    rating: Number(form.rating),
    colors: form.colors
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    image: form.image.trim(),
    description: form.description.trim(),
    features: form.features
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  };
}

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useShop();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = normalizeProduct(form);

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }

    resetForm();
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm(toFormState(product));
  };

  return (
    <section className="admin-layout">
      <div className="section-card">
        <p className="eyebrow">Admin Panel</p>
        <h1>{editingId ? "Edit product" : "Add new product"}</h1>
        <p>Use this panel to manage the storefront catalog with create, update, and delete actions.</p>

        <form className="form-grid admin-form" onSubmit={handleSubmit}>
          <label className="full-span">
            Product name
            <input
              required
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
            />
          </label>
          <label>
            Category
            <input
              required
              value={form.category}
              onChange={(event) => handleChange("category", event.target.value)}
            />
          </label>
          <label>
            Brand
            <input
              required
              value={form.brand}
              onChange={(event) => handleChange("brand", event.target.value)}
            />
          </label>
          <label>
            Price
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={(event) => handleChange("price", event.target.value)}
            />
          </label>
          <label>
            Rating
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              required
              value={form.rating}
              onChange={(event) => handleChange("rating", event.target.value)}
            />
          </label>
          <label className="full-span">
            Image URL
            <input
              required
              value={form.image}
              onChange={(event) => handleChange("image", event.target.value)}
            />
          </label>
          <label className="full-span">
            Colors
            <input
              required
              placeholder="Black, White"
              value={form.colors}
              onChange={(event) => handleChange("colors", event.target.value)}
            />
          </label>
          <label className="full-span">
            Features
            <input
              required
              placeholder="Feature 1, Feature 2"
              value={form.features}
              onChange={(event) => handleChange("features", event.target.value)}
            />
          </label>
          <label className="full-span">
            Description
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
            />
          </label>
          <div className="admin-actions full-span">
            <button type="submit">{editingId ? "Update product" : "Add product"}</button>
            {editingId && (
              <button type="button" className="ghost-button" onClick={resetForm}>
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="section-card">
        <p className="eyebrow">Catalog</p>
        <h2>Manage listed products</h2>
        <div className="admin-table">
          {products.map((product) => (
            <article key={product.id} className="admin-row">
              <img src={product.image} alt={product.name} className="admin-thumb" />
              <div className="admin-row-copy">
                <h3>{product.name}</h3>
                <p>
                  {product.category} • {product.brand} • ${product.price}
                </p>
              </div>
              <div className="admin-row-actions">
                <button type="button" className="ghost-button" onClick={() => startEdit(product)}>
                  Edit
                </button>
                <button type="button" className="danger-button" onClick={() => deleteProduct(product.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
