import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth } from "../firebase";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "firebase/auth";
import { doc, getDoc, setDoc, collection } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./AuthModal.css";
import Navbar from "./navbar";
import bg1 from "../assets/leftImage.jpeg";
import kathakaliGif from "../assets/kathakali.mp4";

const ADMIN_EMAILS = ["avanyasharma299@gmail.com"];

export default function AuthModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("explorer");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // ✅ Create / ensure role profile
    const createUserProfile = async (uid, email, role) => {
        try {
            // base user doc
            const userRef = doc(db, "users", uid);
            const userSnap = await getDoc(userRef);
            if (!userSnap.exists()) {
                await setDoc(userRef, {
                    email,
                    createdAt: new Date()
                });
            }

            // subcollection doc for role
            const roleRef = doc(collection(db, "users", uid, "roles"), role);
            const roleSnap = await getDoc(roleRef);

            if (!roleSnap.exists()) {
                await setDoc(roleRef, {
                    role,
                    photoURL: "",
                    interests: "",
                    badges: [],
                    createdAt: new Date()
                });
            }
        } catch (err) {
            console.error("Error creating user role profile:", err);
        }
    };

    // ✅ Email/Password Auth
    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (role === "admin" && !ADMIN_EMAILS.includes(email)) {
                setError("This email is not authorized as Admin.");
                return;
            }

            if (isLogin) {
                // Login
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                await user.reload();

                if (!user.emailVerified) {
                    await sendEmailVerification(user, {
                        url: window.location.origin,
                        handleCodeInApp: true
                    });
                    await signOut(auth);
                    alert("Please verify your email. A link has been sent.");
                    return;
                }

                await createUserProfile(user.uid, user.email, role);

                // Navigate
                if (role === "admin") navigate("/admin-profile");
                else if (role === "contributor") navigate("/contributor-profile");
                else navigate("/profile");

            } else {
                // Signup
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                const userRole = role === "admin" && !ADMIN_EMAILS.includes(email) ? "explorer" : role;

                await createUserProfile(user.uid, user.email, userRole);

                await sendEmailVerification(user, {
                    url: window.location.origin,
                    handleCodeInApp: true
                });
                await signOut(auth);
                alert("Verification email sent! Please check inbox.");
                return;
            }

            onClose();
        } catch (err) {
            setError(err.message);
        }
    };

    // ✅ Google Auth
    const handleGoogleSignIn = async () => {
        setError("");
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // role decide
            const userRole = ADMIN_EMAILS.includes(user.email) ? "admin" : role;

            await createUserProfile(user.uid, user.email, userRole);

            onClose();

            if (userRole === "admin") navigate("/admin-profile");
            else if (userRole === "contributor") navigate("/contributor-profile");
            else navigate("/profile");

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="auth-modal-fullpage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <Navbar fixed={true} />
                    <button className="close-btn" onClick={onClose}>×</button>

                    <div className="auth-container">
                        <div className="auth-left">
                            <img src={bg1} alt="Login Banner" />
                        </div>

                        <div className="auth-right">
                            <video autoPlay loop muted playsInline className="kathakali-gif">
                                <source src={kathakaliGif} type="video/mp4" />
                            </video>

                            <h2>{isLogin ? "Login" : "Create an Account"}</h2>
                            {error && <p className="error">{error}</p>}

                            {/* Role Selector */}
                            <select value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="explorer">Explorer</option>
                                <option value="contributor">Contributor</option>
                                <option value="admin">Admin</option>
                            </select>

                            <form onSubmit={handleEmailAuth}>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
                            </form>

                            <p className="or-text">OR</p>
                            <button className="google-btn" onClick={handleGoogleSignIn}>
                                Continue with Google
                            </button>

                            <p className="toggle" onClick={() => setIsLogin(!isLogin)}>
                                {isLogin
                                    ? "Don't have an account? Sign Up"
                                    : "Already have an account? Login"}
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
