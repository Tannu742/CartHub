import { createContext, useContext, useMemo, useState } from "react";
import { products } from "../data/products";

const ShopContext = createContext(null);

const defaultCheckout = {
  address: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
  },
  billing: {
    sameAsShipping: true,
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
  },
  payment: {
    method: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  },
};

export function ShopProvider({ children }) {
  const [productItems, setProductItems] = useState(products);
  const [cartItems, setCartItems] = useState([]);
  const [checkout, setCheckout] = useState(defaultCheckout);

  const addToCart = (product, quantity = 1) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...current, { ...product, quantity }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCartItems((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((current) => current.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  const addProduct = (product) => {
    setProductItems((current) => [
      {
        ...product,
        id: current.length ? Math.max(...current.map((item) => item.id)) + 1 : 1,
      },
      ...current,
    ]);
  };

  const updateProduct = (productId, updates) => {
    setProductItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, ...updates } : item))
    );
    setCartItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, ...updates } : item))
    );
  };

  const deleteProduct = (productId) => {
    setProductItems((current) => current.filter((item) => item.id !== productId));
    setCartItems((current) => current.filter((item) => item.id !== productId));
  };

  const updateCheckoutSection = (section, updates) => {
    setCheckout((current) => ({
      ...current,
      [section]: {
        ...current[section],
        ...updates,
      },
    }));
  };

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? (subtotal >= 200 ? 0 : 15) : 0;
    const tax = subtotal * 0.12;
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  }, [cartItems]);

  const value = {
    products: productItems,
    cartItems,
    checkout,
    totals,
    addToCart,
    addProduct,
    updateProduct,
    deleteProduct,
    updateQuantity,
    removeFromCart,
    clearCart,
    updateCheckoutSection,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return context;
}
