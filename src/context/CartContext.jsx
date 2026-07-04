import { createContext, useEffect, useMemo, useState } from "react";

// creates a context object that holds cart data and functions.
// Any component can access this context using useContext(CartContext)
export const CartContext = createContext();

// A wrapper component that provides cart state to the enitre app
// You wrap your <App/> with <CartProvider> So all children can use the cart.
export const CartProvider = ({ children }) => {
  // useState with Local Storage
  // initializes cart state
  // loads saved cart items from localStorage so the cart persists after page reloads.
  // if nothing is saved,it starts as an empty array.
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // useEffect for Persistence
  // Every time the cart changes, it updates localStorage
  // Ensures cart data is always saved.
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  //Adds a product to the cart
  //Uses functional setCart to append to the existing array.
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  //Removes a product by its id
  //Filters out the matching item
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  //Memoizes the context value so it doesn't get recreated unnecessarily
  //Prevents unnecessary re-renders in components using context.
  const value = useMemo(() => ({ cart, addToCart, removeFromCart }), [cart]);

  //Makes cart, addToCart , and removeFromCart available to all child components.
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;

  //Any component can now do:
  // const { cart, addToCart, removeFromCart } = useContext(CartContext);
};
