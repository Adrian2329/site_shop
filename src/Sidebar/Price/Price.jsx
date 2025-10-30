import React, { useState } from "react";
import { FiCheck, FiChevronDown, FiChevronUp } from "react-icons/fi";

const Price = ({ handleChange }) => {
  const [isOpen, setIsOpen] = useState(true);
  const priceRanges = [
    { value: "", label: "All Prices", emoji: "💰" },
    { value: "50", label: "$0 - $50", emoji: "💸" },
    { value: "100", label: "$50 - $100", emoji: "💵" },
    { value: "150", label: "$100 - $150", emoji: "💎" },
    { value: "200", label: "Over $150", emoji: "👑" }
  ];

  return (
    <div className="filter-section">
      <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="filter-title">
          <span className="filter-emoji">💲</span>
          PRICE RANGE
        </h3>
        <button className="accordion-toggle">
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      <div className={`filter-options ${isOpen ? 'open' : 'closed'}`}>
        {priceRanges.map((price) => (
          <label key={price.value} className="filter-option">
            <input
              type="radio"
              onChange={handleChange}
              value={price.value}
              name="price"
              className="filter-input"
            />
            <span className="custom-radio">
              <FiCheck className="check-icon" />
            </span>
            <span className="option-content">
              <span className="option-emoji">{price.emoji}</span>
              <span className="option-label">{price.label}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default Price;