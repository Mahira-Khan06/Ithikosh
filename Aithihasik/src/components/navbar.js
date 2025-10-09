import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import "./Navbar.css";

const Navbar = ({ fixed = false }) => {
  const [showAuth, setShowAuth] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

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
  const handleMyProfile = async () => {
    if (!user) return;

    try {
      // Check contributors collection first
      const contributorRef = doc(db, "contributors", user.uid);
      const contributorSnap = await getDoc(contributorRef);

      if (contributorSnap.exists()) {
        navigate("/contributor-profile");
        setUserDropdown(false);
        return;
      }

      // If not a contributor, fallback to admin or regular user
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const role = userSnap.data().role || "user";
        if (role === "admin") navigate("/admin-profile");
        else navigate("/profile");
      } else {
        navigate("/profile");
      }
    } catch (err) {
      console.error("Error checking profile:", err);
      navigate("/profile");
    }

    setUserDropdown(false);
  };


  return (
    <>
      <div className="custom-navbar-wrapper">
        <nav className={`custom-navbar ${fixed ? "custom-navbar-fixed" : ""}`}>
          <ul className="custom-navbar-list">
            <li><NavLink to="/" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>About</NavLink></li>
            <li><NavLink to="/destinations" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Destinations</NavLink></li>
            <li><NavLink to="/tours" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Tours</NavLink></li>
            <li><NavLink to="/gallery" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Gallery</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Contact</NavLink></li>
            <li><NavLink to="/blog" className={({ isActive }) => "custom-navbar-item " + (isActive ? "custom-active" : "")}>Blog</NavLink></li>

            {user && user.emailVerified && (
              <li className="custom-navbar-item custom-user-icon" onClick={() => setUserDropdown(!userDropdown)}>
                <FaUserCircle size={28} className="custom-tricolor-icon" />
                {userDropdown && (
                  <div className="custom-user-dropdown">
                    <button onClick={handleMyProfile}>My Profile</button>
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </li>
            )}

            {!user && (
              <li className="custom-navbar-item custom-user-icon" onClick={() => setShowAuth(true)}>
                <FaUserCircle size={28} className="custom-tricolor-icon" />
              </li>
            )}
          </ul>
        </nav>
      </div>

      {!user && <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />}
    </>
  );
};

export default Navbar;
