import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">ShopEase</div>
      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Contact</a>
      </nav>
      <input
        type="text"
        className="search-bar"
        placeholder="Search products..."
      />
    </header>
  );
};

export default Header;