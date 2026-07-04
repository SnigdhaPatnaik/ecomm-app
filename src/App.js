// 3. Code Splitting + Lazy Loading Pages
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import React, { Suspense } from "react";

const Home = React.lazy(() => import("./pages/Home"));
const ProductDetails = React.lazy(() => import("./pages/ProductDetails"));
const Cart = React.lazy(() => import("./pages/Cart"));

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} /> */}
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CartProvider>
  )
}
export default App;
//Lazy loading reduces initial bundle size
//Only load pages when needed
