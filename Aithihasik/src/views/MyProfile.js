import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";
import Navbar from "../components/navbar";
import {
  FaMapMarkerAlt,
  FaLandmark,
  FaSave,
  FaStar,
  FaTrash,
  
  FaHeart,
} from "react-icons/fa";
import { GiEarthAsiaOceania, GiLaurelsTrophy, GiMedal } from "react-icons/gi";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import profileBanner from "../images/Profile.jpeg";
import "./MyProfile.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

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
    favorites: {},
    currentLocation: null,
    images: {},
  });
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [watchId, setWatchId] = useState(null);
  const [activeTab, setActiveTab] = useState("favoriteLocations");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState("");
  const [newItemImage, setNewItemImage] = useState(null);
  const [newItemImagePreview, setNewItemImagePreview] = useState(null);

  const navigate = useNavigate();

  // Default options
  const defaultOptions = {
    favoriteLocations: [
      { name: "Taj Mahal", image: "/images/taj.jpg" },
      { name: "Kailasa Temple", image: "/images/kailasa.jpg" },
    ],
    states: [
      { name: "Uttar Pradesh", image: "/images/up.jpg" },
      { name: "Gujarat", image: "/images/gujarat.jpg" },
    ],
    cities: [
      { name: "Agra", image: "/images/agra.jpg" },
      { name: "Ahmedabad", image: "/images/ahmedabad.jpg" },
    ],
    trips: [
      { name: "Solo", image: "/images/solo.jpg" },
      { name: "Friends", image: "/images/friends.jpg" },
    ],
    festivals: [
      { name: "Diwali", image: "/images/diwali.jpg" },
      { name: "Holi", image: "/images/holi.jpg" },
    ],
  };

  // Load user data
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (!u) return navigate("/");
      setUser(u);

      const profileRef = doc(db, "users", u.uid, "roles", "explorer");
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        const data = profileSnap.data();
        setPhotoURL(data.photoURL || "");
        setInterests(data.interests || "");
        setVisitedSites(data.visitedSites || []);
        setBadges(data.badges || []);
        setAchievements(data.achievements || "");
        setPreferences({
          favoriteLocations: data.preferences?.favoriteLocations || defaultOptions.favoriteLocations,
          states: data.preferences?.states || defaultOptions.states,
          cities: data.preferences?.cities || defaultOptions.cities,
          trips: data.preferences?.trips || defaultOptions.trips,
          festivals: data.preferences?.festivals || defaultOptions.festivals,
          favorites: data.preferences?.favorites || {},
          images: data.preferences?.images || {},
          currentLocation: data.preferences?.currentLocation || null,
        });
        setCurrentLocation(data.preferences?.currentLocation || null);
      } else {
        setPreferences(defaultOptions);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Geolocation
  useEffect(() => {
    if (!navigator.geolocation) return;

    const id = navigator.geolocation.watchPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        let locationName = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          if (res.ok) {
            const data = await res.json();
            if (data.display_name) locationName = data.display_name;
          }
        } catch (err) {
          console.warn("Reverse geocoding failed:", err);
        }
        const newLocation = { lat: latitude, lng: longitude, place: locationName };
        setCurrentLocation(newLocation);
        setPreferences((prev) => ({ ...prev, currentLocation: newLocation }));
      },
      (err) => console.error("Live tracking error:", err),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );

    setWatchId(id);
    return () => navigator.geolocation.clearWatch(id);
  }, [user]);

  // Profile photo upload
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

  // Save profile
  const handleSave = async () => {
    if (!user) return;
    const profileRef = doc(db, "users", user.uid, "roles", "explorer");
    try {
      await setDoc(
        profileRef,
        { photoURL, interests, achievements, visitedSites, badges, preferences },
        { merge: true }
      );
      alert("Explorer profile updated successfully!");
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

  // Toggle preference selection
  const togglePreference = (field, name) => {
    setPreferences((prev) => {
      const exists = prev[field].map((item) => item.name).includes(name);
      const updated = exists
        ? prev[field].filter((item) => item.name !== name)
        : [...prev[field], { name, image: prev.images[name] || "/images/placeholder.jpg" }];
      return { ...prev, [field]: updated };
    });
  };

  // Toggle heart favorite
  const toggleFavorite = (tab, name) => {
    setPreferences((prev) => {
      const current = prev.favorites[tab] || [];
      const updated = current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name];
      return { ...prev, favorites: { ...prev.favorites, [tab]: updated } };
    });
  };

  // Add new modal
  const handleAddNew = (tab) => {
    setNewItemName("");
    setNewItemImage(null);
    setNewItemImagePreview(null);
    setShowAddModal(tab);
  };

  const handleModalImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 500,
        useWebWorker: true,
      });
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItemImage(reader.result);
        setNewItemImagePreview(reader.result);
      };
      reader.readAsDataURL(compressedFile);
    } catch (err) {
      alert("Error uploading image (<200KB).");
    }
  };

  const handleModalSubmit = () => {
    if (!newItemName) return alert("Enter a name!");
    const newItem = { name: newItemName, image: newItemImage || "/images/placeholder.jpg" };
    setPreferences((prev) => ({
      ...prev,
      [showAddModal]: [...prev[showAddModal], newItem],
      images: { ...prev.images, [newItemName]: newItem.image },
    }));
    setShowAddModal(false);
  };

  return (
    <div className="profile-wrapper">
      <Navbar fixed={true} />

      <div className="profile-banner" style={{ backgroundImage: `url(${profileBanner})` }}></div>
      <div className="profile-photo-container">
        <img src={photoURL || "/default-avatar.png"} alt="Profile" className="profile-photo" />
        <label className="upload-label">
          <input type="file" accept="image/*" onChange={handlePhotoUpload} />
          {loading ? "Uploading..." : "Change Photo"}
        </label>
      </div>

      <div className="profile-card">
        <h2>{user?.displayName || "Heritage Explorer"}</h2>
        <p>{user?.email}</p>

        <div className="preferences-section">
          <h3><GiEarthAsiaOceania /> Travelling Preferences</h3>

          <div className="preference-group">
            <label><FaMapMarkerAlt /> Current Location:</label>
            {currentLocation ? (
              <p className="location-text">📍 {currentLocation.place}</p>
            ) : (
              <p>Fetching your live location...</p>
            )}
            {currentLocation && (
              <div className="map-container">
                <MapContainer
                  center={[currentLocation.lat, currentLocation.lng]}
                  zoom={13}
                  scrollWheelZoom={false}
                  style={{ height: "200px", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                  />
                  <Marker position={[currentLocation.lat, currentLocation.lng]}>
                    <Popup>{currentLocation.place}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}
          </div>

          <div className="tab-scroll">
            {Object.keys(defaultOptions).map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.replace(/([A-Z])/g, " $1")}
              </button>
            ))}
          </div>

          <div className="showcase-row">
            {preferences[activeTab]?.map((item, idx) => {
              const imgSrc = item.image || "/images/placeholder.jpg";
              const isFavorite = preferences.favorites[activeTab]?.includes(item.name);
              const isActive = true;
              return (
                <div key={idx} className={`pref-card ${isActive ? "active" : ""}`}>
                  <img src={imgSrc} alt={item.name} />
                  <h4>{item.name}</h4>
                  <button onClick={() => togglePreference(activeTab, item.name)}>
                    {isActive ? "Visited" : "Mark Visited"}
                  </button>
                  <button
                    className={`heart ${isFavorite ? "favorited" : ""}`}
                    onClick={() => toggleFavorite(activeTab, item.name)}
                  >
                    <FaHeart />
                  </button>
                  <button className="remove-btn" onClick={() => togglePreference(activeTab, item.name)}>
                    <FaTrash />
                  </button>
                </div>
              );
            })}
            <div className="pref-card add-new" onClick={() => handleAddNew(activeTab)}>
              <h4>+ Add New</h4>
            </div>
          </div>
        </div>

        <div className="sections-grid">
          <div className="card achievement-card">
            <h3><GiLaurelsTrophy /> Heritage Journey</h3>
            <textarea
              placeholder="Write about your heritage journey / achievements"
              value={achievements}
              onChange={(e) => setAchievements(e.target.value)}
            />
          </div>

          <div className="card visited-card">
            <h3><FaLandmark /> Visited Heritage Sites</h3>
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
            <h3><GiMedal /> Badges Earned</h3>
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
        </div>

        <button className="save-profile-btn" onClick={handleSave}><FaSave /> Save Profile</button>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add new {showAddModal.replace(/([A-Z])/g, " $1")}</h3>
            <input
              type="text"
              placeholder="Name"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
            />
            <input type="file" accept="image/*" onChange={handleModalImageChange} />
            {newItemImagePreview && <img src={newItemImagePreview} alt="Preview" className="preview-img" />}
            <button onClick={handleModalSubmit}>Add</button>
            <button onClick={() => setShowAddModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
