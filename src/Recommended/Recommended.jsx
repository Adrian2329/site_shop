import React, { useState } from "react";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./Recommended.css";

function Recommended({ handleClick }) {
  const [activeBrand, setActiveBrand] = useState("all");
  const [scrollPosition, setScrollPosition] = useState(0);

  const brands = [
    { id: "all", name: "All Products", emoji: "🌟" },
    { id: "Nike", name: "Nike", emoji: "👟" },
    { id: "Adidas", name: "Adidas", emoji: "🔄" },
    { id: "Puma", name: "Puma", emoji: "🐆" },
    { id: "Vans", name: "Vans", emoji: "🛹" },
    { id: "New Balance", name: "New Balance", emoji: "⚡" },
    { id: "Converse", name: "Converse", emoji: "⭐" }
  ];

  const handleBrandClick = (brandId) => {
    setActiveBrand(brandId);
    handleClick(brandId === "all" ? "all" : brandId);
  };

  const scroll = (direction) => {
    const container = document.querySelector('.brands-scroll');
    const scrollAmount = 200;
    const newPosition = direction === 'left'
      ? scrollPosition - scrollAmount
      : scrollPosition + scrollAmount;

    setScrollPosition(newPosition);
    container.scrollTo({ left: newPosition, behavior: 'smooth' });
  };

  return (
    <div className="recommended-section">
      <div className="recommended-header">
        <div className="section-title">
          <FiStar className="title-icon" />
          <h2>Popular Brands</h2>
        </div>

        <div className="scroll-controls">
          <button
            className="scroll-btn left"
            onClick={() => scroll('left')}
          >
            <FiChevronLeft />
          </button>
          <button
            className="scroll-btn right"
            onClick={() => scroll('right')}
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="brands-scroll">
        <div className="brands-container">
          {brands.map((brand) => (
            <button
              key={brand.id}
              className={`brand-btn ${activeBrand === brand.id ? 'active' : ''}`}
              onClick={() => handleBrandClick(brand.id)}
            >
              <span className="brand-emoji">{brand.emoji}</span>
              <span className="brand-name">{brand.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Recommended;