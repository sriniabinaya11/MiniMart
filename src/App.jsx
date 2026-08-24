import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar – all pages */}
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/about" element={<About />} />

        {/* Cart page */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
