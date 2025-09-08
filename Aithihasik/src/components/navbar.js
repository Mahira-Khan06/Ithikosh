// src/components/Navbar.js
import React, { useState } from "react";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa"; 
import "./Navbar.css"; 

const Navbar = () => {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <nav className="navbar">
        <ul className="navbar-list">
          <li className="navbar-item">Home</li>
          <li className="navbar-item">About Us</li>
          <li className="navbar-item">Destinations</li>
          <li className="navbar-item">Tours</li>
          <li className="navbar-item">Gallery</li>
          <li className="navbar-item">Contact</li>
          <li className="navbar-item">Blog</li>
          <li className="navbar-item user-icon" onClick={() => setShowAuth(true)}>
            <FaUserCircle size={28} />
          </li>
        </ul>
      </nav>

      {/* Full-page Auth Modal */}
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
};

export default Navbar;
