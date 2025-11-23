import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">Bookshelf Najla</Link>
        <nav>
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}
