import React, { useState } from "react";
import { FiHeart, FiSearch, FiX } from "react-icons/fi";
import { AiOutlineShoppingCart, AiOutlineUserAdd } from "react-icons/ai";
import "./Nav.css";

function Nav({
  query,
  handleInputChange,
  cartItems,
  wishlistItems = [],
  toggleCartModal,
  toggleAuthForm
}) {
  const [cartCount, setCartCount] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const wishlistCount = wishlistItems?.length || 0;

  React.useEffect(() => {
    setCartCount(cartItems.reduce((total, item) => total + item.quantity, 0));
  }, [cartItems]);

  return (
    <nav className="nav-main">
      {/* Логотип */}
      <div className="nav-logo">
        <div className="logo-icon">👟</div>
        <span className="logo-text">SNEAKMAX</span>
      </div>

      {/* Поиск */}
      <div className={`nav-search ${isSearchOpen ? 'search-open' : ''}`}>
        <div className="search-container">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for your dream sneakers..."
            className="search-input"
            value={query}
            onChange={handleInputChange}
          />
          <button
            className="search-close"
            onClick={() => setIsSearchOpen(false)}
          >
            <FiX />
          </button>
        </div>
        <button
          className="search-toggle"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <FiSearch />
        </button>
      </div>

      {/* Иконки действий */}
      <div className="nav-actions">
        <button className="nav-btn wishlist-btn">
          <FiHeart className="nav-icon" />
          {wishlistCount > 0 && <span className="wishlist-badge">{wishlistCount}</span>}
          <span className="btn-tooltip">Wishlist</span>
        </button>

        <button className="nav-btn cart-btn" onClick={toggleCartModal}>
          <AiOutlineShoppingCart className="nav-icon" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          <span className="btn-tooltip">Cart</span>
        </button>

        <button className="nav-btn auth-btn" onClick={toggleAuthForm}>
          <AiOutlineUserAdd className="nav-icon" />
          <span className="btn-tooltip">Account</span>
        </button>
      </div>
    </nav>
  );
}

export default Nav;