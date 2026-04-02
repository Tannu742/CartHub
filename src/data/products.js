export const products = [
  {
    id: 1,
    name: "AeroRun Pro Sneakers",
    category: "Footwear",
    brand: "Velociti",
    price: 129,
    rating: 4.7,
    colors: ["Graphite", "Volt"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description:
      "Lightweight running sneakers with responsive foam, breathable mesh, and all-day comfort.",
    features: ["Breathable knit upper", "Shock-absorbing midsole", "Grip outsole"],
  },
  {
    id: 2,
    name: "CityFold Backpack",
    category: "Accessories",
    brand: "Urban Grid",
    price: 89,
    rating: 4.5,
    colors: ["Sand", "Black"],
    image:
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80",
    description:
      "A compact everyday backpack with a padded laptop sleeve, hidden pockets, and water-resistant shell.",
    features: ["15-inch laptop compartment", "Water-resistant fabric", "Quick-access zip pocket"],
  },
  {
    id: 3,
    name: "Luma Overshirt",
    category: "Apparel",
    brand: "Northline",
    price: 74,
    rating: 4.4,
    colors: ["Olive", "Cream"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    description:
      "Relaxed-fit overshirt made for layering with soft brushed cotton and utility-inspired pockets.",
    features: ["Relaxed fit", "Brushed cotton", "Dual chest pockets"],
  },
  {
    id: 4,
    name: "Pulse Smartwatch",
    category: "Electronics",
    brand: "Nexa",
    price: 199,
    rating: 4.8,
    colors: ["Midnight", "Silver"],
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description:
      "Fitness-first smartwatch with health tracking, GPS, and a bright AMOLED display.",
    features: ["Heart-rate tracking", "GPS ready", "7-day battery life"],
  },
  {
    id: 5,
    name: "Terra Ceramic Bottle",
    category: "Home",
    brand: "Morrow",
    price: 39,
    rating: 4.2,
    colors: ["Clay", "Stone"],
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80",
    description:
      "Minimal reusable bottle with ceramic inner coating that helps preserve pure taste.",
    features: ["Ceramic interior", "Leak-proof cap", "Thermal insulation"],
  },
  {
    id: 6,
    name: "Frame Wireless Headphones",
    category: "Electronics",
    brand: "Soniq",
    price: 159,
    rating: 4.6,
    colors: ["Ivory", "Carbon"],
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description:
      "Noise-isolating wireless headphones with deep bass, low-latency audio, and soft memory cushions.",
    features: ["40-hour battery", "Fast charge", "Bluetooth multipoint"],
  },
];

export const categories = ["All", ...new Set(products.map((product) => product.category))];
export const brands = ["All", ...new Set(products.map((product) => product.brand))];
