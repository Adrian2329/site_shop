import React, { useState } from "react";
import { BsFillBagFill, BsStarFill, BsStar } from "react-icons/bs";
import { FiHeart, FiZoomIn, FiX } from "react-icons/fi";
import "./Card.css";

const Card = ({
  id,
  img,
  title,
  star,
  reviews,
  newPrice,
  prevPrice,
  onAddToCart,
  isInWishlist = false,
  onToggleWishlist
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart({ id, img, title, newPrice, prevPrice });
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(id);
    }
  };

  const openZoom = (e) => {
    e.stopPropagation();
    setIsZoomOpen(true);
  };

  const closeZoom = (e) => {
    e.stopPropagation();
    setIsZoomOpen(false);
  };

  const renderStars = () => {
    const stars = [];
    const rating = star || 4;

    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ?
        <BsStarFill key={i} className="star filled" /> :
        <BsStar key={i} className="star" />
      );
    }
    return stars;
  };

  const hasDiscount = prevPrice > newPrice;
  const discountPercent = hasDiscount ? Math.round((1 - newPrice / prevPrice) * 100) : 0;

  return (
    <>
      <div
        className="product-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="card-image-container">
          <img src={img} alt={title} className="card-image" />

          <div className={`image-overlay ${isHovered ? 'visible' : ''}`}>
            <button className="action-btn zoom-btn" onClick={openZoom}>
              <FiZoomIn />
            </button>
            <button
              className={`action-btn wishlist-btn ${isInWishlist ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              <FiHeart />
            </button>
          </div>

          {hasDiscount && (
            <div className="discount-badge">
              -{discountPercent}%
            </div>
          )}
        </div>

        <div className="card-content">
          <h3 className="product-title">{title}</h3>

          <div className="rating-section">
            <div className="stars">
              {renderStars()}
            </div>
            <span className="reviews-count">({reviews})</span>
          </div>

          <div className="price-section">
            <div className="prices">
              <span className="current-price">${newPrice}</span>
              {hasDiscount && (
                <span className="original-price">${prevPrice}</span>
              )}
            </div>
            <button
              className="add-to-cart-btn"
              onClick={handleAddToCart}
            >
              <BsFillBagFill className="cart-icon" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {isZoomOpen && (
        <div className="zoom-modal-overlay" onClick={closeZoom}>
          <div className="zoom-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="zoom-close-btn" onClick={closeZoom}>
              <FiX />
            </button>
            <img src={img} alt={title} className="zoom-image" />
            <div className="zoom-product-info">
              <h3>{title}</h3>
              <div className="zoom-rating">
                <div className="stars">
                  {renderStars()}
                </div>
                <span>({reviews} reviews)</span>
              </div>
              <div className="zoom-price">${newPrice}</div>
              <button className="zoom-add-to-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button
                className={`zoom-wishlist-btn ${isInWishlist ? 'active' : ''}`}
                onClick={handleWishlist}
              >
                <FiHeart />
                {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Card;