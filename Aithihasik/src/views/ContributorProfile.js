import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "./ContributorProfile.css";

export default function ContributorProfile() {
    const [user, setUser] = useState(null);
    const [bio, setBio] = useState("");
    const [blogs, setBlogs] = useState([]);
    const [skills, setSkills] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (!u) return navigate("/");
            setUser(u);

            const userDoc = await getDoc(doc(db, "users", u.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                setBio(data.bio || "");
                setBlogs(data.blogs || []);
                setSkills(data.skills || []);
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    const handleSave = async () => {
        if (!user) return;

        await setDoc(
            doc(db, "users", user.uid, "roles", "contributor"),
            { bio, blogs, skills },
            { merge: true }
        );

        alert("Contributor profile updated!");
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    return (
        <div className="contrib-profile-wrapper">
            <Navbar fixed={true} />
            <h2 className="contrib-profile-heading">Contributor Profile</h2>
            <p className="contrib-profile-email">Email: {user?.email}</p>

            <div className="contrib-profile-section">
                <label className="contrib-profile-label">Bio:</label>
                <textarea
                    className="contrib-profile-textarea"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                />
            </div>

            <div className="contrib-profile-section">
                <label className="contrib-profile-label">Skills:</label>
                <input
                    type="text"
                    className="contrib-profile-input"
                    placeholder="Comma separated"
                    value={skills.join(", ")}
                    onChange={(e) => setSkills(e.target.value.split(",").map(s => s.trim()))}
                />
            </div>

            <div className="contrib-profile-section">
                <h3 className="contrib-profile-subheading">Blogs Posted:</h3>
                <ul className="contrib-profile-blog-list">
                    {blogs.map((blog, idx) => <li key={idx}>{blog}</li>)}
                </ul>
            </div>

            <button className="contrib-profile-save-btn" onClick={handleSave}>Save Profile</button>
            <button className="contrib-profile-logout-btn" onClick={handleLogout}>Logout</button>
        </div>
    );
}
