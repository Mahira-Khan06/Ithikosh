import React, { useState } from "react";
import QutubMinar from "./QutubMinar";
import "./expandableCard.css";

export default function ExpandableCard() {
  const [expanded, setExpanded] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");

  const handleAudioTourClick = () => {
    if (!popupMsg) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            // Qutub Minar approx coordinates: 28.5245° N, 77.1855° E
            const distance = getDistanceFromLatLonInKm(
              latitude,
              longitude,
              28.5245,
              77.1855
            );
            if (distance <= 5) {
              setPopupMsg(
                "You are near Qutub Minar! Enjoy our audio tour on Ithikosh 🎧"
              );
            } else {
              setPopupMsg(
                "You are far from Qutub Minar. Audio tour can still be explored!"
              );
            }
          },
          (error) => {
            setPopupMsg(
              "Location access denied. Audio tour can still be explored!"
            );
          }
        );
      } else {
        setPopupMsg("Geolocation not supported. Audio tour can still be explored!");
      }
    }
  };

  // Haversine formula to calculate distance in km
  function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  return (
    <div className={`exp-card-wrapper ${expanded ? "expanded" : ""}`}>
      <div className="exp-card">
        <div className="exp-card-header">
          <h2>Qutub Minar</h2>
          <button onClick={() => setExpanded(!expanded)}>
            {expanded ? "Close" : "View"}
          </button>
        </div>

        <div className={`exp-card-content ${expanded ? "show" : ""}`}>
          {expanded && (
            <>
              <QutubMinar />

              {/* Audio Tour Button */}
              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <button
                  onClick={handleAudioTourClick}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#c44536",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Play Audio Tour
                </button>

                {/* Location popup */}
                {popupMsg && (
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "10px",
                      background: "#f9f1e7",
                      border: "1px solid #c44536",
                      borderRadius: "8px",
                      color: "#854627",
                      fontWeight: "500",
                      animation: "fadeIn 0.5s",
                    }}
                  >
                    {popupMsg}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
