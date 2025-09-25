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

  // Fetch Monument Data
  useEffect(() => {
    const fetchMonument = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/monuments/${siteId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data = await res.json();
        if (!data) throw new Error("No data returned from server");

        setMonumentData(data);
        console.log("✅ Monument data fetched:", data);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setMonumentData(null);
      }
    };

    if (siteId) fetchMonument();
  }, [siteId]);

  // Load TTS Voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      let selected;
      if (lang === "hi") selected = voices.find(v => v.lang === "hi-IN");
      else
        selected =
          voices.find(v =>
            v.name.toLowerCase().includes("female") ||
            v.name.toLowerCase().includes("zira") ||
            (v.lang === "en-IN" && v.name.toLowerCase().includes("google"))
          ) || voices[0];
      setVoice(selected);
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

  // TTS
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

  if (!monumentData) return <p className="monument-loading">Loading...</p>;

  const { filters, museumExtras } = monumentData;

  return (
    <div className="monument-page">
      <h1 className="monument-title">{monumentData.name}</h1>

      {monumentData.imageUrl && (
        <img src={monumentData.imageUrl} alt={monumentData.name} className="monument-hero-img" />
      )}

      <p className="monument-description">{monumentData.description}</p>

      <div className="monument-meta">
        <p><strong>Era:</strong> {monumentData.era}</p>
        <p><strong>Built By:</strong> {monumentData.builtBy}</p>
        <p><strong>Architecture Style:</strong> {monumentData.architectureStyle}</p>
        <p><strong>Location:</strong> {monumentData.location?.city}, {monumentData.location?.state}</p>
        <p><strong>Visiting Hours:</strong> {filters?.visitingHours}</p>
        <p><strong>Ticket Price:</strong>
          Domestic: {filters?.ticketPrice?.domestic},
          Foreigner: {filters?.ticketPrice?.foreigner},
          Children: {filters?.ticketPrice?.children}
        </p>
      </div>

      <div className="monument-details">
        <h3>Historical Significance</h3>
        <p>{filters?.historicalSignificance}</p>

        <h3>Cultural Significance</h3>
        <p>{filters?.culturalSignificance}</p>

        <h3>Special Facts</h3>
        <ul>
          {filters?.specialFacts?.map((fact, idx) => (
            <li key={idx}>{fact}</li>
          ))}
        </ul>

        <h3>Spots & Features</h3>
        {monumentData.spots?.map((spot, idx) => (
          <div key={idx} className="monument-spot-card">
            <h4>{spot.name}</h4>
            <p><strong>EN:</strong> {spot.description?.en}</p>
            <p><strong>HI:</strong> {spot.description?.hi}</p>
          </div>
        ))}

        {museumExtras && (
          <>
            <h3>Museum Extras</h3>
            {museumExtras.history && <p>{museumExtras.history}</p>}
            {museumExtras.openingHours && (
              <p>
                <strong>Summer:</strong> {museumExtras.openingHours.summer} |
                <strong> Winter:</strong> {museumExtras.openingHours.winter}
              </p>
            )}
            {museumExtras.entryFees && <p><strong>Entry Fees:</strong> {museumExtras.entryFees}</p>}
            {museumExtras.howToReach && (
              <p>
                <strong>How to Reach:</strong> Railway: {museumExtras.howToReach.railway}, Airport: {museumExtras.howToReach.airport}, Road: {museumExtras.howToReach.road}
              </p>
            )}
          </>
        )}
      </div>

      {/* Audio Tour Section */}
      <div className="monument-audio-tour-section">
        {!tourActive ? (
          <button className="monument-start-tour-btn" onClick={() => setTourActive(true)}>
            🚩 Start Audio Tour
          </button>
        ) : (
          <div>
            <p>🎧 Audio Tour Active — walk around to hear stories!</p>
            <div className="monument-lang-toggle">
              <button className={lang === "en" ? "monument-active-lang" : ""} onClick={() => setLang("en")}>English</button>
              <button className={lang === "hi" ? "monument-active-lang" : ""} onClick={() => setLang("hi")}>हिंदी</button>
            </div>
          </div>
        )}
      </div>

      {/* Popup for spots */}
      {activePopup && (
        <div className={`monument-audio-popup ${isSpeaking ? "monument-speaking" : ""}`}>
          <p>📍 {activePopup.name} - You're here!</p>
          <button onClick={() => handleSpeak(activePopup.description[lang])} disabled={isSpeaking}>
            {isSpeaking ? "🔊 Playing..." : "▶️ Listen"}
          </button>
          {isSpeaking && <button onClick={() => window.speechSynthesis.cancel()}>⏹ Stop</button>}
        </div>
      )}

      {/* Blogs */}
      {monumentData.blogs?.length > 0 && (
        <div className="monument-blogs-full">
          <h3>All Blogs</h3>
          {monumentData.blogs.map((blog, idx) => (
            <div key={idx} className={`monument-blog-card ${expandedBlog === idx ? "monument-expanded" : ""}`} onMouseEnter={() => setExpandedBlog(idx)}>
              <h4>{blog.title}</h4>
              <p className="monument-blog-meta"><strong>{blog.category}</strong> · {blog.author}</p>
              {expandedBlog === idx && (
                <>
                  <div className="monument-divider"></div>
                  <p className="monument-blog-content">{blog.content}</p>
                  {blog.tags?.length > 0 && (
                    <div className="monument-blog-tags">{blog.tags.map((tag, tIdx) => <span key={tIdx} className="monument-tag-pill">{tag}</span>)}</div>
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
