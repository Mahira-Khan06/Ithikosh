import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle } from "react-icons/fa";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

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
    const [role, setRole] = useState("explorer");
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (u) {
                try {
                    const userRef = doc(db, "users", u.uid);
                    const userSnap = await getDoc(userRef);

                    if (!userSnap.exists()) {
                        setUser(u);
                        setRole("explorer"); // default
                    } else {
                        const fetchedRole = userSnap.data().role || "explorer";
                        setUser(u);
                        setRole(fetchedRole);
                    }
                } catch (err) {
                    console.error("Error fetching role:", err);
                    setRole("explorer");
                }
            } else {
                setUser(null);
                setRole("explorer");
            }
        });

        return () => unsubscribe();
    }, []);


    const handleLogout = async () => {
        await signOut(auth);
        setUserDropdown(false);
        setRole("explorer");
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
                                <button
                                    onClick={() => {
                                        // Route based on exact role
                                        if (role === "Admin") {
                                            navigate("/admin-profile");
                                        } else if (role === "contributor") {
                                            navigate("/contributor-profile");
                                        } else {
                                            navigate("/profile"); 
                                        }
                                        setUserDropdown(false);
                                    }}
                                >
                                    {role === "Admin"
                                        ? "Admin Dashboard"
                                        : role === "contributor"
                                            ? "Contributor Profile"
                                            : "My Profile"}
                                </button>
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
