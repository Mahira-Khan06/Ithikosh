// src/components/Navbar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ fixed = false }) => {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <nav className={`navbar ${fixed ? "navbar-fixed" : ""}`}>
        <ul className="navbar-list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/destinations"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Destinations
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tours"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Tours
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/gallery"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) => (isActive ? "navbar-item active" : "navbar-item")}
            >
              Blog
            </NavLink>
          </li>
          <li className="navbar-item user-icon" onClick={() => setShowAuth(true)}>
            <FaUserCircle size={28} />
          </li>
        </ul>
      </nav>

      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
};

export default Navbar;
