import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth } from "../firebase";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";
import "./AuthModal.css";
import Navbar from "./navbar";

export default function AuthModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (isLogin) {
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                await user.reload();

                if (!user.emailVerified) {
                    await sendEmailVerification(user, {
                        url: window.location.origin,
                        handleCodeInApp: true,
                    });
                    alert("Please verify your email first! Verification mail sent again.");
                    return;
                }
            } else {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                await sendEmailVerification(user, {
                    url: window.location.origin,
                    handleCodeInApp: true,
                });

                alert("Verification email sent! Please check your inbox before logging in.");
            }

            onClose();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGoogleSignIn = async () => {
        setError("");
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            onClose();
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
                    onClick={onClose}
                >
                    <motion.div
                        className="auth-modal-rectangle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Navbar fixed={true} />
                        <button className="close-btn" onClick={onClose}>×</button>
                        <h2>{isLogin ? "Login" : "Create Account"}</h2>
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
                            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
