import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";
import Navbar from "../components/navbar";
import "./ContributorProfile.css";

export default function ContributorProfile() {
    const [user, setUser] = useState(null);
    const [bio, setBio] = useState("");
    const [skills, setSkills] = useState([]);
    const [avatarUrl, setAvatarUrl] = useState("/placeholder.svg");
    const [heroUrl, setHeroUrl] = useState("/mountain-hero-banner.jpg");
    const navigate = useNavigate();

    // Static blogs for all users
    const staticBlogs = [
        { title: "Ad Heritage Temple", status: "Pending" },
        { title: "Mountain Adventure", status: "Approved" },
        { title: "City Food Tour", status: "Approved" },
    ];

    const totalBlogs = staticBlogs.length;
    const totalSkills = skills.length;

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (!u) return navigate("/");
            setUser(u);

            const contributorDoc = await getDoc(doc(db, "contributors", u.uid));
            if (contributorDoc.exists()) {
                const data = contributorDoc.data();
                setBio(data.bio || "");
                setSkills(data.skills || []);
                setAvatarUrl(data.avatar || "/placeholder.svg");
                setHeroUrl(data.hero || "/mountain-hero-banner.jpg");
            }
        });
        return () => unsubscribe();
    }, [navigate]);
    const [skillInput, setSkillInput] = useState("");

    const handleAddSkill = () => {
        const trimmed = skillInput.trim();
        if (trimmed && !skills.includes(trimmed)) {
            setSkills([...skills, trimmed]);
            setSkillInput("");
        }
    };

    const handleRemoveSkill = (index) => {
        const updated = [...skills];
        updated.splice(index, 1);
        setSkills(updated);
    };

    const handleAvatarUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !user) return;

        const localUrl = URL.createObjectURL(file);
        setAvatarUrl(localUrl);

        try {
            const compressedFile = await imageCompression(file, { maxSizeMB: 0.2, maxWidthOrHeight: 300, useWebWorker: true });
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Data = reader.result;
                setAvatarUrl(base64Data);
                await setDoc(doc(db, "contributors", user.uid), { avatar: base64Data }, { merge: true });
            };
            reader.readAsDataURL(compressedFile);
        } catch (err) {
            console.error("Avatar upload failed:", err);
        }
    };

    const handleHeroUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !user) return;

        const localUrl = URL.createObjectURL(file);
        setHeroUrl(localUrl);

        try {
            const compressedFile = await imageCompression(file, { maxSizeMB: 0.5, maxWidthOrHeight: 1200, useWebWorker: true });
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Data = reader.result;
                setHeroUrl(base64Data);
                await setDoc(doc(db, "contributors", user.uid), { hero: base64Data }, { merge: true });
            };
            reader.readAsDataURL(compressedFile);
        } catch (err) {
            console.error("Hero upload failed:", err);
        }
    };

    const handleSave = async () => {
        if (!user) return;
        await setDoc(doc(db, "contributors", user.uid), { bio, skills }, { merge: true });
        alert("Profile updated!");
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    return (
        <div className="profile-wrapper">
            <Navbar />

            {/* Hero Banner */}
            <div className="hero-banner" style={{ backgroundImage: `url(${heroUrl})` }}>
                <div className="hero-content">
                    <div className="avatar-container">
                        <img src={avatarUrl} alt="Profile" className="avatar-img" />
                        <label className="file-btn">
                            Change Avatar
                            <input type="file" accept="image/*" onChange={handleAvatarUpload} />
                        </label>
                    </div>
                    <div className="profile-info">
                        <h1>{user?.email}</h1>
                        <p className="badge badge-contributor">Contributor</p>
                    </div>
                </div>

                <label className="hero-upload-btn">
                    Change Header
                    <input type="file" accept="image/*" onChange={handleHeroUpload} />
                </label>
            </div>

            {/* Bio */}
            <div className="section">
                <h2>Bio</h2>
                <textarea className="textarea" value={bio} onChange={(e) => setBio(e.target.value)} />
            </div>

            {/* Skills */}
            <div className="section">
                <h2>Skills</h2>

                {/* Input to add a skill */}
                <div className="skills-input">
                    <input
                        type="text"
                        placeholder="Add a skill"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        className="input"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddSkill();
                        }}
                    />
                    <button className="button button-primary button-small" onClick={handleAddSkill}>
                        Add
                    </button>
                </div>

                {/* List of skills */}
                <div className="skills-list">
                    {skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">
                            {skill}
                            <button onClick={() => handleRemoveSkill(idx)}>×</button>
                        </span>
                    ))}
                </div>
            </div>

            {/* Analytics */}
            <div className="section">
                <h2>Analytics</h2>
                <div style={{ display: "flex", gap: "20px" }}>
                    <div style={{ background: "#cfbe54", color: "#fff", padding: "15px", borderRadius: "8px", flex: 1, textAlign: "center" }}>
                        <h3>Total Blogs</h3>
                        <p>{totalBlogs}</p>
                    </div>
                    <div style={{ background: "#854627", color: "#fff", padding: "15px", borderRadius: "8px", flex: 1, textAlign: "center" }}>
                        <h3>Total Skills</h3>
                        <p>{totalSkills}</p>
                    </div>
                </div>
            </div>

            {/* Blogs */}
            <div className="section">
                <h2>Blogs Posted</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
                    {staticBlogs.map((blog, idx) => (
                        <div key={idx} style={{
                            background: "#f1dfcf",
                            padding: "12px",
                            borderRadius: "10px",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
                        }}>
                            <h4 style={{ margin: "0 0 6px 0", color: "#854627" }}>{blog.title}</h4>
                            <p style={{ margin: 0, fontWeight: "bold", color: blog.status === "Pending" ? "#d32f2f" : "#2e7d32" }}>
                                {blog.status}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Save & Logout */}
            <div className="section">
                <button className="button button-primary" onClick={handleSave}>Save Profile</button>
                <button className="button button-secondary" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
}
