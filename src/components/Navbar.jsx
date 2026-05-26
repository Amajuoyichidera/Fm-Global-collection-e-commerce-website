import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = useSelector((state) =>
    state.cart.items.reduce((a, b) => a + b.quantity, 0)
  );

  return (
    <nav className="nav">

      <div className="navLeft">

        <div className="logo">
          FM
        </div>

        <h2 className="brandName">
          FM GLOBAL COLLECTION
        </h2>

      </div>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div className={`links ${menuOpen ? "showMenu" : ""}`}>
        <Link onClick={() => setMenuOpen(false)} to="/">
          Home
        </Link>

        <Link onClick={() => setMenuOpen(false)} to="/products">
          Products
        </Link>

        <Link onClick={() => setMenuOpen(false)} to="/about">
          About
        </Link>

        <Link
          onClick={() => setMenuOpen(false)}
          to="/cart"
          className="cartLink"
        >
          🛒 Cart

          {cartCount > 0 && (
            <span className="cartBadge">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

    </nav>
  );
}