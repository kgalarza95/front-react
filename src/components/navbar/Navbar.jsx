import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">🎮 GameTracker</h2>
      <ul className="navbar-links">
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/library">Biblioteca</Link>
        </li>
        <li>
          <Link to="/reviews">Reseñas</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
