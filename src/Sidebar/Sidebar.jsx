import React, { useState } from "react";
import { FiFilter, FiX } from "react-icons/fi";
import Category from "./Category/Category";
import Colors from "./Colors/Colors";
import Price from "./Price/Price";
import "./Sidebar.css";

function Sidebar({ handleChange }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Filter Button */}
      <button 
        className="mobile-filter-btn"
        onClick={() => setIsMobileOpen(true)}
      >
        <FiFilter />
        <span>Filters</span>
      </button>

      {/* Sidebar */}
      <section className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <FiFilter className="filter-icon" />
            <h2>FILTERS</h2>
          </div>
          <button 
            className="sidebar-close"
            onClick={() => setIsMobileOpen(false)}
          >
            <FiX />
          </button>
        </div>

        {/* Content */}
        <div className="sidebar-content">
          <Category handleChange={handleChange} />
          <Price handleChange={handleChange} />
          <Colors handleChange={handleChange} />
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <button 
            className="apply-filters-btn"
            onClick={() => setIsMobileOpen(false)}
          >
            Apply Filters
          </button>
        </div>
      </section>

      {/* Overlay */}
      {isMobileOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}

export default Sidebar;