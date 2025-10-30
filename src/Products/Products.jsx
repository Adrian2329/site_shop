import React, { useState } from "react";
import { FiGrid, FiList } from "react-icons/fi";
import "./Products.css";

const Products = ({ result }) => {
  const [viewMode, setViewMode] = useState("grid");

  return (
    <section className="products-section">
      {/* Header with View Toggle */}
      <div className="products-header">
        <h2 className="products-title">
          Discover Your Style
          <span className="products-count"> ({React.Children.count(result)} products)</span>
        </h2>

        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <FiGrid />
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <FiList />
          </button>
        </div>
      </div>

      {/* Products Container */}
      <div className={`products-container ${viewMode}`}>
        {result && result.length > 0 ? (
          result
        ) : (
          <div className="empty-state">
            <div className="empty-icon">👟</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters to see more results</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;