import React from "react";
import "./Filters.css";

const Filters = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <aside className="filters">
      <h3>Categories</h3>
      <ul>
        {categories.map((category) => (
          <li key={category}>
            <label>
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={() => onCategoryChange(category)}
              />
              {category}
            </label>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Filters;