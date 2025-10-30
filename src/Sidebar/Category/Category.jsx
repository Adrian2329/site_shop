import React, { useState } from "react";
import { FiCheck, FiChevronDown, FiChevronUp } from "react-icons/fi";
import "./Category.css";

function Category({ handleChange }) {
  const [isOpen, setIsOpen] = useState(true);
  const categories = [
    { value: "", label: "All", emoji: "🌟" },
    { value: "sneakers", label: "Sneakers", emoji: "👟" },
    { value: "flats", label: "Flats", emoji: "🥿" },
    { value: "sandals", label: "Sandals", emoji: "🩴" },
    { value: "heels", label: "Heels", emoji: "👠" }
  ];

  return (
    <div className="filter-section">
      <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="filter-title">
          <span className="filter-emoji">📁</span>
          CATEGORY
        </h3>
        <button className="accordion-toggle">
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      <div className={`filter-options ${isOpen ? 'open' : 'closed'}`}>
        {categories.map((category) => (
          <label key={category.value} className="filter-option">
            <input
              type="radio"
              onChange={handleChange}
              value={category.value}
              name="category"
              className="filter-input"
            />
            <span className="custom-radio">
              <FiCheck className="check-icon" />
            </span>
            <span className="option-content">
              <span className="option-emoji">{category.emoji}</span>
              <span className="option-label">{category.label}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default Category;