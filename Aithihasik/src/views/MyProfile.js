// src/views/MyProfilePage.jsx
import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";
import Navbar from "../components/navbar";
import { FaMapMarkerAlt, FaCity, FaLandmark, FaSave, FaStar } from "react-icons/fa";
import { GiEarthAsiaOceania, GiLaurelsTrophy, GiMedal } from "react-icons/gi";
import { MdDirectionsWalk } from "react-icons/md";
import borderTop from "../assets/borderTop.png";
import borderBottom from "../assets/borderBottom.png";
import borderLeft from "../assets/borderLeft.png";
import borderRight from "../assets/borderRight.png";
import "./MyProfile.css";

export default function MyProfilePage() {
    const [user, setUser] = useState(null);
    const [photoURL, setPhotoURL] = useState("");
    const [interests, setInterests] = useState("");
    const [achievements, setAchievements] = useState("");
    const [visitedSites, setVisitedSites] = useState([]);
    const [badges, setBadges] = useState([]);
    const [preferences, setPreferences] = useState({
        favoriteLocations: [],
        states: [],
        cities: [],
        trips: [],
        festivals: [],
        currentLocation: null
    });
    const [currentLocation, setCurrentLocation] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const locationOptions = ["Taj Mahal", "Kailasa Temple", "Rani ki Vav", "Hampi", "Khajuraho"];
    const stateOptions = ["Uttar Pradesh", "Gujarat", "Rajasthan", "Karnataka", "Madhya Pradesh"];
    const cityOptions = ["Agra", "Ahmedabad", "Jaipur", "Hampi", "Khajuraho"];
    const tripOptions = ["Solo", "Friends", "Family", "Couple"];
    const festivalOptions = ["Diwali", "Holi", "Navratri", "Pushkar Fair", "Durga Puja"];

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (!u) return navigate("/");
            setUser(u);

            const userDoc = await getDoc(doc(db, "users", u.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                setPhotoURL(data.photoURL || "");
                setInterests(data.interests || "");
                setVisitedSites(data.visitedSites || []);
                setBadges(data.badges || []);
                setAchievements(data.achievements || "");
                setPreferences(data.preferences || {
                    favoriteLocations: [],
                    states: [],
                    cities: [],
                    trips: [],
                    festivals: [],
                    currentLocation: null
                });
                setCurrentLocation(data.preferences?.currentLocation || null);
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setLoading(true);
        try {
            const compressedFile = await imageCompression(file, {
                maxSizeMB: 0.2,
                maxWidthOrHeight: 500,
                useWebWorker: true,
            });
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Image = reader.result;
                setPhotoURL(base64Image);
                await setDoc(doc(db, "users", user.uid), { photoURL: base64Image }, { merge: true });
            };
            reader.readAsDataURL(compressedFile);
        } catch (err) {
            alert("Error uploading photo. Use smaller image (<200KB).");
        } finally {
            setLoading(false);
        }
    };

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                let locationName = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;

                try {
                    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await res.json();
                    if (data.display_name) locationName = data.display_name;
                } catch (err) {
                    console.error("Reverse geocoding failed:", err);
                }

                const newLocation = { lat: latitude, lng: longitude, place: locationName };
                setCurrentLocation(newLocation);
                setPreferences({ ...preferences, currentLocation: newLocation });
                alert(`📍 Location Captured: ${locationName}`);
            },
            (error) => {
                alert("Unable to fetch location. Please allow location access.");
                console.error(error);
            }
        );
    };

    const handleSave = async () => {
        try {
            await setDoc(
                doc(db, "users", user.uid),
                { interests, achievements, visitedSites, badges, preferences, photoURL },
                { merge: true }
            );
            alert("Profile updated successfully!");
        } catch (err) {
            console.error("Error saving profile:", err);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    const handleAddVisitedSite = () => {
        const site = prompt("Enter heritage site visited:");
        if (site) setVisitedSites([...visitedSites, site]);
    };

    const handleAddBadge = () => {
        const badge = prompt("Enter badge name:");
        if (badge) setBadges([...badges, badge]);
    };

    const handlePreferenceChange = (field, value) => {
        setPreferences({ ...preferences, [field]: value });
    };

    return (
        <div className="profile-wrapper">
            {/* Borders */}
            <img src={borderTop} alt="" className="border top" />
            <img src={borderBottom} alt="" className="border bottom" />
            <img src={borderLeft} alt="" className="border left" />
            <img src={borderRight} alt="" className="border right" />

            <div className="profile-card">
                <Navbar fixed={true} />
                <div className="profile-left">
                    <div className="profile-photo-container">
                        <img
                            src={photoURL || "/default-avatar.png"}
                            alt="Profile"
                            className="profile-photo"
                        />
                        <label className="upload-label">
                            <input type="file" accept="image/*" onChange={handlePhotoUpload} />
                            {loading ? "Uploading..." : "Change Photo"}
                        </label>
                    </div>

                    <h2>{user?.displayName || "Heritage Explorer"}</h2>
                    <p>{user?.email}</p>

                    <div className="preferences-section">
                        <h3>
                            <GiEarthAsiaOceania style={{ marginRight: "0.3rem" }} /> Travelling Preferences
                        </h3>

                        {/* Current Location Button */}
                        <div className="preference-group">
                            <label>
                                <FaMapMarkerAlt style={{ marginRight: "0.3rem" }} /> Current Location:
                            </label>
                            <button className="get-location-btn" onClick={handleGetLocation}>
                                Get Current Location
                            </button>
                            {currentLocation && (
                                <p className="location-text">📍 {currentLocation.place}</p>
                            )}
                        </div>

                        {/* Other Preferences */}
                        <div className="preference-group">
                            <label><FaMapMarkerAlt style={{ marginRight: "0.3rem" }} /> Favorite Locations:</label>
                            <select
                                multiple
                                value={preferences.favoriteLocations}
                                onChange={(e) =>
                                    handlePreferenceChange("favoriteLocations",
                                        Array.from(e.target.selectedOptions, (option) => option.value)
                                    )
                                }
                            >
                                {locationOptions.map((loc, idx) => (
                                    <option key={idx} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>

                        <div className="preference-group">
                            <label><GiEarthAsiaOceania style={{ marginRight: "0.3rem" }} /> Visited States:</label>
                            <select
                                multiple
                                value={preferences.states}
                                onChange={(e) =>
                                    handlePreferenceChange("states",
                                        Array.from(e.target.selectedOptions, (option) => option.value)
                                    )
                                }
                            >
                                {stateOptions.map((state, idx) => (
                                    <option key={idx} value={state}>{state}</option>
                                ))}
                            </select>
                        </div>

                        <div className="preference-group">
                            <label><FaCity style={{ marginRight: "0.3rem" }} /> Visited Cities:</label>
                            <select
                                multiple
                                value={preferences.cities}
                                onChange={(e) =>
                                    handlePreferenceChange("cities",
                                        Array.from(e.target.selectedOptions, (option) => option.value)
                                    )
                                }
                            >
                                {cityOptions.map((city, idx) => (
                                    <option key={idx} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>

                        <div className="preference-group">
                            <label><MdDirectionsWalk style={{ marginRight: "0.3rem" }} /> Trips:</label>
                            <select
                                multiple
                                value={preferences.trips}
                                onChange={(e) =>
                                    handlePreferenceChange("trips",
                                        Array.from(e.target.selectedOptions, (option) => option.value)
                                    )
                                }
                            >
                                {tripOptions.map((trip, idx) => (
                                    <option key={idx} value={trip}>{trip}</option>
                                ))}
                            </select>
                        </div>

                        <div className="preference-group">
                            <label><FaStar style={{ marginRight: "0.3rem" }} /> Festivals:</label>
                            <select
                                multiple
                                value={preferences.festivals}
                                onChange={(e) =>
                                    handlePreferenceChange("festivals",
                                        Array.from(e.target.selectedOptions, (option) => option.value)
                                    )
                                }
                            >
                                {festivalOptions.map((fest, idx) => (
                                    <option key={idx} value={fest}>{fest}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Right Side: Achievements, Visited Sites & Badges */}
                <div className="profile-right">
                    <div className="card achievement-card">
                        <h3><GiLaurelsTrophy style={{ marginRight: "0.3rem" }} /> Heritage Journey</h3>
                        <textarea
                            placeholder="Write about your heritage journey / achievements"
                            value={achievements}
                            onChange={(e) => setAchievements(e.target.value)}
                        />
                    </div>

                    <div className="card visited-card">
                        <h3><FaLandmark style={{ marginRight: "0.3rem" }} /> Visited Heritage Sites</h3>
                        <div className="site-grid">
                            {visitedSites.map((site, idx) => (
                                <div key={idx} className="site-card">{site}</div>
                            ))}
                            <button className="add-site-btn" onClick={handleAddVisitedSite}>
                                <FaMapMarkerAlt /> Add Site
                            </button>
                        </div>
                    </div>

                    <div className="card badges-card">
                        <h3><GiMedal style={{ marginRight: "0.3rem" }} /> Badges Earned</h3>
                        <div className="badge-grid">
                            {badges.length > 0 ? (
                                badges.map((badge, idx) => (
                                    <div key={idx} className="badge-card">{badge}</div>
                                ))
                            ) : (
                                <p>No badges yet. Start exploring heritage sites!</p>
                            )}
                            <button className="add-badge-btn" onClick={handleAddBadge}>
                                <FaStar /> Add Badge
                            </button>
                        </div>
                    </div>

                    <button className="save-btn" onClick={handleSave}>
                        <FaSave style={{ marginRight: "0.3rem" }} /> Save Profile
                    </button>
                </div>
            </div>
        </div>
    );
}
