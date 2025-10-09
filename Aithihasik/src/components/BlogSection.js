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
        const res = await fetch(`${API_BASE_URL}/blogs`);
        if (!res.ok) throw new Error("Failed to fetch heritage sites");
        const data = await res.json();
        setSites(data);
      } catch (err) {
        console.error("Error fetching heritage sites:", err);
      }
    };
    fetchSites();
  }, []);

  const getRoute = (item) => `/blogs/${item._id}`;

  return (
    <section className="heritage-section-wrapper">
      {/* LEFT TEXT AREA */}
      <div className="heritage-section-header">
        <h2 className="heritage-section-title">Stories of India’s Timeless Heritage</h2>
        <p className="heritage-section-subtext">
          Explore handpicked blogs that unveil the art, culture, and history shaping India’s heritage.
        </p>
        <button
          className="heritage-section-discover-btn"
          onClick={() => navigate("/discover")}
        >
          Discover More
        </button>

      </div>


      {/* RIGHT IMAGE CAROUSEL */}
      <div className="heritage-section-carousel">
        {sites.map((site) => (
          <div key={site._id} className="heritage-card">
            <img
              src={site.heroImage || "https://via.placeholder.com/300x450"}
              alt={site.title}
              className="heritage-card-image"
            />
            <h3 className="heritage-card-title">{site.title}</h3>
            <button
              className="heritage-card-btn"
              onClick={() => navigate(getRoute(site))}
            >
              Read More &rarr;
            </button>
          </div>
        ))}
      </div>

    </section>
  );
};

export default HeritageSection;
