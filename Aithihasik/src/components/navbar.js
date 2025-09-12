// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import "./Navbar.css";

const Navbar = ({ fixed = false }) => {
  const [showAuth, setShowAuth] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (u) {
        await u.reload(); 
        if (!u.emailVerified) {

          await signOut(auth);
          setUser(null);
          alert("Your email is not verified. Please verify before logging in.");
        } else {
          setUser(u);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUserDropdown(false);
    navigate("/");
  };

  return (
    <>
      <nav className={`navbar ${fixed ? "navbar-fixed" : ""}`}>
        <ul className="navbar-list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/destinations"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Destinations
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tours"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Tours
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? "navbar-item active" : "navbar-item"
              }
            >
              Blog
            </NavLink>
          </li>

          {user && user.emailVerified && (
            <li
              className="navbar-item user-icon"
              onClick={() => setUserDropdown(!userDropdown)}
            >
              <FaUserCircle size={28} />
              {userDropdown && (
                <div className="user-dropdown">
                  <button
                    onClick={() => {
                      setUserDropdown(false);
                      navigate("/profile");
                    }}
                  >
                    My Profile
                  </button>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </li>
          )}

          {!user && (
            <li
              className="navbar-item user-icon"
              onClick={() => setShowAuth(true)}
            >
              <FaUserCircle size={28} />
            </li>
          )}
        </ul>
      </nav>

      {!user && (
        <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
      )}
    </>
  );
};

export default Navbar;
