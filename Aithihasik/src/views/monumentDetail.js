import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./monumentDetail.css";

const PROXIMITY_THRESHOLD = 0.0005;

const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api";

const MonumentDetailPage = () => {
  const { siteId } = useParams();
  const [monumentData, setMonumentData] = useState(null);
  const [expandedBlog, setExpandedBlog] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [currentSpot, setCurrentSpot] = useState(null);
  const [activePopup, setActivePopup] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [voice, setVoice] = useState(null);
  const [lang, setLang] = useState("en");

  // Fetch monument data
  useEffect(() => {
    fetch(`${API_BASE_URL}/monuments/${siteId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => setMonumentData(data))
      .catch(err => console.error("Fetch error:", err));
  }, [siteId]);

  // Load voices for TTS
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      let selected;
      if (lang === "hi") selected = voices.find(v => v.lang === "hi-IN");
      else
        selected = voices.find(
          v =>
            v.name.toLowerCase().includes("female") ||
            v.name.toLowerCase().includes("zira") ||
            (v.lang === "en-IN" && v.name.toLowerCase().includes("google"))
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

  // Check proximity
  useEffect(() => {
    if (!monumentData?.spots || !userLocation || !tourActive) return;
    const nearbySpot = monumentData.spots.find(spot => {
      const latDiff = Math.abs(userLocation.lat - spot.lat);
      const lngDiff = Math.abs(userLocation.lng - spot.lng);
      return latDiff <= PROXIMITY_THRESHOLD && lngDiff <= PROXIMITY_THRESHOLD;
    });
    if (nearbySpot && nearbySpot !== currentSpot) {
      setCurrentSpot(nearbySpot);
      setActivePopup(nearbySpot);
    }
  }, [userLocation, monumentData, currentSpot, tourActive]);

  // Text-to-Speech
  const handleSpeak = text => {
    if (!window.speechSynthesis) return;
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

  if (!monumentData) return <p>Loading...</p>;

  return (
    <div className="monument-page">
      <h1>{monumentData.name}</h1>
      <p className="site-id">🆔 Site ID: {siteId}</p>

      {monumentData.imageUrl && (
        <img src={monumentData.imageUrl} alt={monumentData.name} className="hero-img" />
      )}

      <p className="monument-description">{monumentData.description}</p>

      <div className="monument-meta">
        <p><strong>Era:</strong> {monumentData.era}</p>
        <p><strong>Dynasty:</strong> {monumentData.dynasty}</p>
        <p><strong>Architecture Style:</strong> {monumentData.architectureStyle}</p>
        <p><strong>Location:</strong> {monumentData.location?.city}, {monumentData.location?.state}</p>
      </div>

      {/* Audio Tour Section */}
      <div className="audio-tour-section">
        {!tourActive ? (
          <button className="start-tour-btn" onClick={() => setTourActive(true)}>
            🚩 Start Audio Tour
          </button>
        ) : (
          <div>
            <p>🎧 Audio Tour Active — walk around to hear stories!</p>
            <div className="lang-toggle">
              <button
                className={lang === "en" ? "active-lang" : ""}
                onClick={() => setLang("en")}
              >English</button>
              <button
                className={lang === "hi" ? "active-lang" : ""}
                onClick={() => setLang("hi")}
              >हिंदी</button>
            </div>
          </div>
        )}
      </div>

      {/* Popup when user is at a spot */}
      {activePopup && (
        <div className={`audio-popup ${isSpeaking ? "speaking" : ""}`}>
          <p>📍 {activePopup.name} - You're here!</p>
          <button onClick={() => handleSpeak(activePopup.description[lang])} disabled={isSpeaking}>
            {isSpeaking ? "🔊 Playing..." : "▶️ Listen"}
          </button>
          {isSpeaking && (
            <button onClick={() => window.speechSynthesis.cancel()}>⏹ Stop</button>
          )}
        </div>
      )}

      {/* Blogs */}
      {monumentData.blogs?.length > 0 && (
        <div className="monument-blogs-full">
          <h3>All Blogs</h3>
          {monumentData.blogs.map((blog, idx) => (
            <div
              key={idx}
              className={`blog-card ${expandedBlog === idx ? "expanded" : ""}`}
              onMouseEnter={() => setExpandedBlog(idx)}
            >
              <h4>{blog.title}</h4>
              <p className="blog-meta"><strong>{blog.category}</strong> · {blog.author}</p>
              {expandedBlog === idx && (
                <>
                  <div className="divider"></div>
                  <p className="blog-content">{blog.content}</p>
                  {blog.tags?.length > 0 && (
                    <div className="blog-tags">
                      {blog.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="tag-pill">{tag}</span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MonumentDetailPage;
