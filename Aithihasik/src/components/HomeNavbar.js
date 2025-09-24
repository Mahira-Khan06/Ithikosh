import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import "./HomeNavbar.css";

// Import logos from assets
import ABlogo from "../assets/ABlogo.png";        // Atmanirbhar Bharat
import MIClogo from "../assets/MIClogo.png";      // Ministry of Culture
import MIIlogo from "../assets/MIIlogo.png";      // Make in India
import MyGovLogo from "../assets/mygov.png";      // MyGov

const HomeNavbar = () => {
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

    return (
        <>
            <div className="navbar-wrapper">
                {/* Left logos */}
                <div className="navbar-logos-left">
                    <img src={MIClogo} alt="Ministry of Culture" className="logo-MIC" />
                    <img src={ABlogo} alt="Atmanirbhar Bharat" className="logo-AB" />
                </div>

                {/* Center navbar */}
                <nav className="navbar">
                    <ul className="navbar-list">
                        <li><NavLink to="/" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Home</NavLink></li>
                        <li><NavLink to="/about" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>About</NavLink></li>
                        <li><NavLink to="/destinations" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Destinations</NavLink></li>
                        <li><NavLink to="/tours" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Tours</NavLink></li>
                        <li><NavLink to="/gallery" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Gallery</NavLink></li>
                        <li><NavLink to="/contact" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Contact</NavLink></li>
                        <li><NavLink to="/blog" className={({ isActive }) => "navbar-item " + (isActive ? "active" : "")}>Blog</NavLink></li>
                    </ul>

                    {/* User icon */}
                    <div className="user-icon">
                        {user && user.emailVerified ? (
                            <div className="tricolor-wrapper" onClick={() => setUserDropdown(!userDropdown)}>
                                <FaUserCircle size={28} className="tricolor-icon" />
                            </div>
                        ) : (
                            <div className="tricolor-wrapper" onClick={() => setShowAuth(true)}>
                                <FaUserCircle size={28} className="tricolor-icon" />
                            </div>
                        )}
                        {userDropdown && (
                            <div className="user-dropdown">
                                <button onClick={() => navigate("/profile")}>My Profile</button>
                                <button onClick={handleLogout}>Logout</button>
                            </div>
                        )}
                    </div>


                </nav>

                {/* Right logos */}
                <div className="navbar-logos-right">
                    <img src={MIIlogo} alt="Make in India" className="logo-MII" />
                    <img src={MyGovLogo} alt="MyGov" className="logo-MyGov" />
                </div>
            </div>

            {!user && <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />}
        </>
    );
};

export default HomeNavbar;
