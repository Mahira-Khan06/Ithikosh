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
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./AuthModal.css";
import Navbar from "./navbar";
import bg1 from "../assets/leftImage.jpeg";
import kathakaliGif from "../assets/kathakali.mp4";

export default function AuthModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const createUserProfile = async (uid, email) => {
        try {
            await setDoc(doc(db, "users", uid), {
                email,
                photoURL: "",
                interests: "",
                badges: []
            }, { merge: true });
        } catch (err) {
            console.error("Error creating user profile:", err);
        }
    };

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (isLogin) {
                // Login
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                await user.reload(); // refresh user info

                if (!user.emailVerified) {
                    await sendEmailVerification(user, {
                        url: window.location.origin,
                        handleCodeInApp: true,
                    });

                    await signOut(auth); // force logout if not verified
                    alert("Please verify your email before logging in. A new link has been sent.");
                    return; // stop navigation
                }
            } else {
                // Signup
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                await createUserProfile(user.uid, user.email);

                await sendEmailVerification(user, {
                    url: window.location.origin,
                    handleCodeInApp: true,
                });

                await signOut(auth); // log them out until verified
                alert("Verification email sent! Please check your inbox before logging in.");
                return;
            }

            onClose();
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGoogleSignIn = async () => {
        setError("");
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            await createUserProfile(user.uid, user.email);

            onClose();
            navigate("/");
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
                                Your browser does not support the video tag.
                            </video>

                            <h2>{isLogin ? "Login" : "Create an Account"}</h2>
                            {error && <p className="error">{error}</p>}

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
