import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./FortDetailPage.css";

const PROXIMITY_THRESHOLD = 0.0005;
const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api";

const FortDetailPage = () => {
  const { siteId } = useParams();
  const [fortData, setFortData] = useState(null);
  const [expandedBlog, setExpandedBlog] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [currentSpot, setCurrentSpot] = useState(null);
  const [activePopup, setActivePopup] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [voice, setVoice] = useState(null);
  const [lang, setLang] = useState("en");

  // Fetch fort from backend
  useEffect(() => {
    const fetchFort = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/monuments/${siteId}`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setFortData(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchFort();
  }, [siteId]);

  // TTS voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      let selected;
      if (lang === "hi") selected = voices.find(v => v.lang === "hi-IN");
      else selected = voices.find(
        v => v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("zira") || (v.lang === "en-IN" && v.name.toLowerCase().includes("google"))
      );
      setVoice(selected || voices[0]);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [lang]);

  // Track user location
  useEffect(() => {
    if (!navigator.geolocation || !tourActive) return;
    const watchId = navigator.geolocation.watchPosition(pos => {
      setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
    return () => navigator.geolocation.clearWatch(watchId);
  }, [tourActive]);

  // Proximity check for audio tour
  useEffect(() => {
    if (!fortData?.spots || !userLocation || !tourActive) return;
    const nearbySpot = fortData.spots.find(spot => {
      const latDiff = Math.abs(userLocation.lat - spot.lat);
      const lngDiff = Math.abs(userLocation.lng - spot.lng);
      return latDiff <= PROXIMITY_THRESHOLD && lngDiff <= PROXIMITY_THRESHOLD;
    });
    if (nearbySpot && nearbySpot !== currentSpot) {
      setCurrentSpot(nearbySpot);
      setActivePopup(nearbySpot);
    }
  }, [userLocation, fortData, currentSpot, tourActive]);

  const handleSpeak = (text) => {
    if (!window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice || null;
    utterance.lang = lang === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  if (!fortData) return <p className="temple-loading-text">Loading Fort Details...</p>;

  return (
    <div className="temple-page">
      {/* Hero Section */}
      <div className="temple-hero-section">
        {fortData.imageUrl && <img src={fortData.imageUrl} alt={fortData.name} className="temple-hero-img" />}
        <div className="temple-hero-overlay"></div>
        <div className="temple-hero-content">
          <span className="temple-badge">{fortData.category}</span>
          <h1 className="temple-hero-title">{fortData.name}</h1>
          <div className="temple-hero-meta">
            <span>Era: {fortData.era}</span>
            <span>Dynasty: {fortData.dynasty}</span>
            <span>Style: {fortData.architectureStyle}</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="temple-main-container">
        <div className="temple-main-left">
          {/* Description */}
          <div className="temple-description-card">
            <p>{fortData.description}</p>
          </div>

          {/* Filters */}
          {fortData.filters && (
            <div className="temple-card">
              <h2>Highlights</h2>
              {fortData.filters.historicalSignificance && <p><strong>History:</strong> {fortData.filters.historicalSignificance}</p>}
              {fortData.filters.architectureDetails && <p><strong>Architecture:</strong> {fortData.filters.architectureDetails}</p>}
              {fortData.filters.culturalSignificance && <p><strong>Cultural Significance:</strong> {fortData.filters.culturalSignificance}</p>}
              {fortData.filters.specialFacts?.length > 0 && (
                <ul>
                  {fortData.filters.specialFacts.map((fact, idx) => <li key={idx}>{fact}</li>)}
                </ul>
              )}
            </div>
          )}

          {/* Audio Tour */}
          <div className="temple-card">
            <h2>Audio Tour</h2>
            {!tourActive ? (
              <button className="start-tour-btn" onClick={() => setTourActive(true)}>🚩 Start Audio Tour</button>
            ) : (
              <div>
                <p>🎧 Audio Tour Active — move around to hear stories!</p>
                <div className="lang-toggle">
                  <button className={lang === "en" ? "active-lang" : ""} onClick={() => setLang("en")}>English</button>
                  <button className={lang === "hi" ? "active-lang" : ""} onClick={() => setLang("hi")}>हिंदी</button>
                </div>
              </div>
            )}
          </div>

          {/* Current Spot Popup */}
          {activePopup && (
            <div className={`temple-card audio-popup ${isSpeaking ? "speaking" : ""}`}>
              <p>📍 {activePopup.name} - You're here!</p>
              <button onClick={() => handleSpeak(activePopup.description?.[lang])} disabled={isSpeaking}>
                {isSpeaking ? "🔊 Playing..." : "▶️ Listen"}
              </button>
              {isSpeaking && <button onClick={() => window.speechSynthesis.cancel()}>⏹ Stop</button>}
            </div>
          )}

          {/* Blogs */}
          {fortData.blogs?.length > 0 && (
            <div className="temple-blogs-section">
              <h2>All Blogs</h2>
              <div className="temple-blogs-grid">
                {fortData.blogs.map((blog, idx) => (
                  <div key={idx} className={`temple-blog-card ${expandedBlog === idx ? "expanded" : ""}`} onMouseEnter={() => setExpandedBlog(idx)}>
                    <h3>{blog.title}</h3>
                    <p className="blog-meta"><strong>{blog.category}</strong> · {blog.author}</p>
                    {expandedBlog === idx && (
                      <>
                        <div className="divider"></div>
                        <p>{blog.content}</p>
                        {blog.tags?.length > 0 && <div className="blog-tags">{blog.tags.map((tag, tIdx) => <span key={tIdx} className="tag-pill">{tag}</span>)}</div>}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="temple-sidebar">
          <div className="temple-gradient-card">
            <h3>Fort Info</h3>
            <ul>
              <li><strong>Location:</strong> {fortData.location?.city}, {fortData.location?.state}</li>
              <li><strong>Era:</strong> {fortData.era}</li>
              <li><strong>Dynasty:</strong> {fortData.dynasty}</li>
              <li><strong>Style:</strong> {fortData.architectureStyle}</li>
              <li><strong>3D Model:</strong> {fortData.model3DUrl ? <a href={fortData.model3DUrl} target="_blank" rel="noopener noreferrer">View</a> : "N/A"}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FortDetailPage;
