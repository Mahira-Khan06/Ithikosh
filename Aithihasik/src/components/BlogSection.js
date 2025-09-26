import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./blogSection.css";

const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api";

const HeritageSection = () => {
  const [sites, setSites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSites = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/monuments`); // your monuments API
        if (!res.ok) throw new Error("Failed to fetch heritage sites");
        const data = await res.json();
        setSites(data);
      } catch (err) {
        console.error("Error fetching heritage sites:", err);
      }
    };
    fetchSites();
  }, []);

  const getRoute = (item) => `/monuments/${item._id}`;

  return (
    <section className="heritage-section-wrapper">
      {/* LEFT TEXT AREA */}
      <div className="heritage-section-header">
        <h2 className="heritage-section-title">FEATURED HERITAGE SITES</h2>
        <p className="heritage-section-subtext">
          Explore the timeless beauty and cultural legacy of India’s heritage.
        </p>
        <button className="heritage-section-discover-btn">Discover More</button>
      </div>

      {/* RIGHT IMAGE CAROUSEL */}
      <div className="heritage-section-carousel">
        {sites.map((site) => (
          <div key={site._id} className="heritage-card">
            <img
              src={site.heroImage || "https://via.placeholder.com/300x450"}
              alt={site.name}
              className="heritage-card-image"
            />
            <button
              className="heritage-card-btn"
              onClick={() => navigate(getRoute(site))}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeritageSection;
