import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import "./HomeNavbar.css";

// Import logos
import ABlogo from "../assets/ABlogo.png";
import MIClogo from "../assets/MIClogo.png";
import MIIlogo from "../assets/MIIlogo.png";
import MyGovLogo from "../assets/mygov.png";

const HomeNavbar = () => {
    const [showAuth, setShowAuth] = useState(false);
    const [userDropdown, setUserDropdown] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (u) setUser(u);
            else setUser(null);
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
            // First check contributors collection
            const contributorRef = doc(db, "contributors", user.uid);
            const contributorSnap = await getDoc(contributorRef);

            if (contributorSnap.exists()) {
                navigate("/contributor-profile");
            } else {
                // Then check admin/user collection
                const userRef = doc(db, "users", user.uid);
                const userSnap = await getDoc(userRef);

                if (userSnap.exists()) {
                    const role = userSnap.data().role || "user";
                    if (role === "admin") navigate("/admin-profile");
                    else navigate("/profile");
                } else {
                    navigate("/profile");
                }
            }
        } catch (err) {
            console.error("Error checking profile:", err);
            navigate("/profile");
        }

        setUserDropdown(false);
    };

    return (
        <>
            <div className="navbar-wrapper">
                <div className="navbar-logos-left">
                    <img src={MIClogo} alt="Ministry of Culture" className="logo-MIC" />
                    <img src={ABlogo} alt="Atmanirbhar Bharat" className="logo-AB" />
                </div>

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

                    <div className="user-icons-wrapper" style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        <div className="cart-wrapper" onClick={() => alert("Cart clicked! (simulation)")}>
                            <FaShoppingCart size={24} style={{ color: "white" }} />
                            <span className="cart-badge">3</span>
                        </div>

                        <div className="user-wrapper" onClick={() => user ? setUserDropdown(!userDropdown) : setShowAuth(true)}>
                            <FaUserCircle size={28} style={{ color: "white" }} />
                        </div>

                        {userDropdown && (
                            <div className="user-dropdown">
                                <button onClick={handleMyProfile}>
                                    Contributor/Profile
                                </button>
                                <button onClick={handleLogout}>Logout</button>
                            </div>
                        )}
                    </div>
                </nav>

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
