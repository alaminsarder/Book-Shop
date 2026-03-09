import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import { useCart } from "./context/CartContext";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBooks from "./pages/AdminBooks";
import AdminRoute from "./admin/AdminRoute";

export default function App() {
  const { cartCount, total } = useCart();
  const location = useLocation();

  return (
    <div className="container">
      <header className="topbar">
        <div className="brand">
          <div className="logo" />
          <div className="brandText">
            <h1>Book Shop</h1>
            <p>Curated reads • Fast checkout</p>
          </div>
        </div>

        <nav className="nav" aria-label="Primary navigation">
          <NavLink to="/" end className="navLink">
            Home
          </NavLink>
          <NavLink to="/shop" className="navLink">
            Shop
          </NavLink>
          <NavLink to="/cart" className="navLink">
            Cart <span className="navBadge">{cartCount}</span>
          </NavLink>
          <NavLink to="/checkout" className="navLink">
            Checkout
          </NavLink>
          <NavLink to="/admin" className="navLink">
            Admin
          </NavLink>
        </nav>

        <div className="kpis">
          <span>Items</span> <b>{cartCount}</b>
          <span>•</span>
          <span>Total</span> <b>৳ {total}</b>
        </div>
      </header>

      <div className="shell">
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="page"
          >
            <Routes location={location}>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<Checkout />} />

              {/* Admin (LocalStorage demo) */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/books"
                element={
                  <AdminRoute>
                    <AdminBooks />
                  </AdminRoute>
                }
              />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>

      <footer className="footerNote">© {new Date().getFullYear()} Book Shop</footer>
    </div>
  );
}