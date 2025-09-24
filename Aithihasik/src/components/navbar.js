import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import "./Navbar.css";

const Navbar = ({ fixed = false }) => {
  const [showAuth, setShowAuth] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [user, setUser] = useState(null);
  const [hideOnScroll, setHideOnScroll] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Track user authentication
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (u) {
        await u.reload();
        if (!u.emailVerified) {
          await signOut(auth);
          setUser(null);
          alert("Your email is not verified. Please verify before logging in.");
        } else setUser(u);
      } else setUser(null);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUserDropdown(false);
    navigate("/");
  };

  // Hide navbar on scroll (only for homepage)
  useEffect(() => {
    if (location.pathname !== "/") return;

    let lastScroll = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setHideOnScroll(currentScroll > lastScroll && currentScroll > 100);
      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <>
      <div className={`custom-navbar-wrapper ${hideOnScroll ? "custom-navbar-hidden" : ""}`}>
        <nav className={`custom-navbar ${fixed ? "custom-navbar-fixed" : ""}`}>
          <ul className="custom-navbar-list">
            <li><NavLink to="/" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>About</NavLink></li>
            <li><NavLink to="/destinations" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Destinations</NavLink></li>
            <li><NavLink to="/tours" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Tours</NavLink></li>
            <li><NavLink to="/gallery" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Gallery</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Contact</NavLink></li>
            <li><NavLink to="/blog" className={({ isActive })=>"custom-navbar-item "+(isActive?"custom-active":"")}>Blog</NavLink></li>

            {user && user.emailVerified && (
              <li className="custom-navbar-item custom-user-icon" onClick={() => setUserDropdown(!userDropdown)}>
                <FaUserCircle size={28} className="custom-tricolor-icon"/>
                {userDropdown && (
                  <div className="custom-user-dropdown">
                    <button onClick={() => { setUserDropdown(false); navigate("/profile"); }}>My Profile</button>
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </li>
            )}

            {!user && (
              <li className="custom-navbar-item custom-user-icon" onClick={() => setShowAuth(true)}>
                <FaUserCircle size={28} className="custom-tricolor-icon"/>
              </li>
            )}
          </ul>
        </nav>
      </div>

      {!user && <AuthModal isOpen={showAuth} onClose={()=>setShowAuth(false)}/>}
    </>
  );
};

export default Navbar;
