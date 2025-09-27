import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./MuseumDetailPage.css";

const PROXIMITY_THRESHOLD = 0.0005;

const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api";

const MuseumDetailPage = () => {
  const { siteId } = useParams();
  const [museumData, setMuseumData] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [currentSpot, setCurrentSpot] = useState(null);
  const [activePopup, setActivePopup] = useState(null);
  const [tourActive, setTourActive] = useState(false);
  const [voice, setVoice] = useState(null);
  const [lang, setLang] = useState("en");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Fetch museum data
  useEffect(() => {
    fetch(`${API_BASE_URL}/monuments/${siteId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => setMuseumData(data))
      .catch(err => console.error("Fetch error:", err));
  }, [siteId]);

  // TTS voices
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

  // User location
  useEffect(() => {
    if (!navigator.geolocation || !tourActive) return;
    const watchId = navigator.geolocation.watchPosition(pos => {
      setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
    return () => navigator.geolocation.clearWatch(watchId);
  }, [tourActive]);

  // Proximity check
  useEffect(() => {
    if (!museumData?.spots || !userLocation || !tourActive) return;
    const nearbySpot = museumData.spots.find(spot => {
      const latDiff = Math.abs(userLocation.lat - spot.lat);
      const lngDiff = Math.abs(userLocation.lng - spot.lng);
      return latDiff <= PROXIMITY_THRESHOLD && lngDiff <= PROXIMITY_THRESHOLD;
    });
    if (nearbySpot && nearbySpot !== currentSpot) {
      setCurrentSpot(nearbySpot);
      setActivePopup(nearbySpot);
    }
  }, [userLocation, museumData, currentSpot, tourActive]);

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

  if (!museumData) return <p>Loading...</p>;

  const extras = museumData.museumExtras || {};

  return (
    <div className="museum-page">
      {/* Hero */}
      <div className="hero-section">
        <img
          src={museumData.imageUrl || "/placeholder.jpg"}
          alt={museumData.name}
          className="hero-img"
        />
        <div className="hero-overlay">
          <h1>{museumData.name}</h1>
          <p>{museumData.location?.city}, {museumData.location?.state}</p>
        </div>
      </div>

      <div className="museum-content">
        <section className="overview">
          <h2>Overview</h2>
          <p>{museumData.description}</p>
        </section>

        <section className="visit-info">
          <h2>Visit Info</h2>
          <p><strong>Opening Hours (Summer):</strong> {museumData.museumExtras?.openingHours?.summer || "N/A"}</p>
          <p><strong>Opening Hours (Winter):</strong> {museumData.museumExtras?.openingHours?.winter || "N/A"}</p>
          <p><strong>Entry Fees:</strong> {museumData.museumExtras?.entryFees || "N/A"}</p>
          <p><strong>History:</strong> {museumData.museumExtras?.history || "N/A"}</p>
          <p><strong>Estimated Visiting Time:</strong> {museumData.filters?.estimatedVisitingTime || "N/A"}</p>
        </section>


        <section className="highlights">
          <h2>Highlights & Artifacts</h2>
          <ul>
            {museumData.filters?.specialArtifacts?.map((artifact, idx) => (
              <li key={idx}>{artifact}</li>
            ))}
          </ul>
        </section>


        <section className="architecture">
          <h2>Architecture</h2>
          <p>{museumData.filters?.architectureDetails}</p>
        </section>

        <section className="cultural-significance">
          <h2>Cultural Significance</h2>
          <p>{museumData.filters?.culturalSignificance}</p>
        </section>

        <section className="exhibitions">
          <h2>Exhibitions</h2>
          <ul>
            {museumData.filters?.exhibitions?.map((exhibit, idx) => (
              <li key={idx}>{exhibit}</li>
            ))}
          </ul>
        </section>

        <section className="how-to-reach">
          <h2>How to Reach</h2>
          <p><strong>By Railway:</strong> {museumData.museumExtras?.howToReach?.railway}</p>
          <p><strong>By Airport:</strong> {museumData.museumExtras?.howToReach?.airport}</p>
          <p><strong>By Road:</strong> {museumData.museumExtras?.howToReach?.road}</p>
        </section>

        <section className="nearby-places">
          <h2>Nearby Restaurants & Hotels</h2>
          <p><strong>Restaurants:</strong> {museumData.museumExtras?.nearbyRestaurants?.join(", ")}</p>
          <p><strong>Hotels:</strong> {museumData.museumExtras?.nearbyHotels?.join(", ")}</p>
        </section>

        <section className="tips">
          <h2>Visitor Tips</h2>
          <ul>
            {museumData.museumExtras?.tips?.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </section>



        <section className="audio-tour">
          {!tourActive ? (
            <button onClick={() => setTourActive(true)}>🚩 Start Audio Tour</button>
          ) : (
            <div>
              <p>🎧 Audio Tour Active — walk around to hear stories!</p>
              <button
                className={lang === "en" ? "active-lang" : ""}
                onClick={() => setLang("en")}
              >English</button>
              <button
                className={lang === "hi" ? "active-lang" : ""}
                onClick={() => setLang("hi")}
              >हिंदी</button>
            </div>
          )}
        </section>

        {activePopup && (
          <div className={`audio-popup ${isSpeaking ? "speaking" : ""}`}>
            <p>📍 {activePopup.name} - You're here!</p>
            <button
              onClick={() => handleSpeak(activePopup.description?.[lang] || "")}
              disabled={isSpeaking}
            >
              {isSpeaking ? "🔊 Playing..." : "▶️ Listen"}
            </button>
            {isSpeaking && (
              <button onClick={() => window.speechSynthesis.cancel()}>⏹ Stop</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MuseumDetailPage;
