import React, { useState } from "react";
import { FiCheck, FiChevronDown, FiChevronUp } from "react-icons/fi";

function Colors({ handleChange }) {
  const [isOpen, setIsOpen] = useState(true);
  const colors = [
    { value: "black", label: "Black", color: "#000000", emoji: "⚫" },
    { value: "blue", label: "Blue", color: "#3b82f6", emoji: "🔵" },
    { value: "red", label: "Red", color: "#ef4444", emoji: "🔴" },
    { value: "green", label: "Green", color: "#22c55e", emoji: "🟢" },
    { value: "white", label: "White", color: "#ffffff", emoji: "⚪" }
  ];

  return (
    <div className="filter-section">
      <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="filter-title">
          <span className="filter-emoji">🎨</span>
          COLORS
        </h3>
        <button className="accordion-toggle">
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      <div className={`filter-options ${isOpen ? 'open' : 'closed'}`}>
        <label className="filter-option">
          <input
            type="radio"
            onChange={handleChange}
            value=""
            name="color"
            className="filter-input"
          />
          <span className="custom-radio">
            <FiCheck className="check-icon" />
          </span>
          <span className="option-content">
            <span className="option-emoji">🌈</span>
            <span className="option-label">All Colors</span>
          </span>
        </label>

        {colors.map((color) => (
          <label key={color.value} className="filter-option">
            <input
              type="radio"
              onChange={handleChange}
              value={color.value}
              name="color"
              className="filter-input"
            />
            <span
              className="color-swatch"
              style={{ backgroundColor: color.color }}
            >
              <FiCheck className="color-check-icon" />
            </span>
            <span className="option-content">
              <span className="option-emoji">{color.emoji}</span>
              <span className="option-label">{color.label}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default Colors;