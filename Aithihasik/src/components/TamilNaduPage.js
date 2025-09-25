import React from "react";
import Navbar from "./navbar";
import "./ItineraryPage.css";
import Footer from "./Footer";


const TamilNaduPage = () => {
  return (
    <div className="itinerary-page">
    <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: "url('/temple images/Brihadeeswarar_temple.jpg')" }}>
        <div className="hero-overlay">
          <h1>Tamil Nadu Temple Trail</h1>
          <p className="route">Chennai → Mahabalipuram → Thanjavur → Madurai</p>
          <p className="price">₹42,000 | 2–5 People</p>
          <button className="book-btn">Book Now</button>
        </div>
      </section>

      {/* Overview */}
      <section className="overview">
        <h2>Overview</h2>
        <p>
          Journey into the heart of Tamil Nadu, where towering gopurams,
          intricate carvings, and living traditions define every step.
          This itinerary explores the architectural brilliance of
          Mahabalipuram, the grandeur of the Brihadeeswarar Temple at
          Thanjavur, and the spiritual energy of Madurai’s Meenakshi Temple.
          Along the way, enjoy South Indian delicacies, classical dance,
          and heritage hotels that make your trip unforgettable.
        </p>
      </section>

      {/* Day by Day Plan */}
      <section className="day-plan">
        <h2>Day by Day Itinerary</h2>

        <div className="day">
          <h3>Day 1: Chennai Arrival & City Tour</h3>
          <p><strong>Highlights:</strong> Marina Beach, Kapaleeshwarar Temple, San Thome Basilica</p>
          <p><strong>Meals:</strong> Authentic South Indian Dinner</p>
          <p><strong>Stay:</strong> The Residency Towers, Chennai</p>
        </div>

        <div className="day">
          <h3>Day 2: Chennai → Mahabalipuram</h3>
          <p><strong>Route:</strong> Chennai – Mahabalipuram (60 km, 2 hrs)</p>
          <p><strong>Highlights:</strong> Shore Temple, Arjuna’s Penance, Five Rathas</p>
          <p><strong>Stay:</strong> Radisson Blu Temple Bay Resort</p>
        </div>

        <div className="day">
          <h3>Day 3: Mahabalipuram → Thanjavur</h3>
          <p><strong>Route:</strong> 270 km (~6 hrs)</p>
          <p><strong>Highlights:</strong> Brihadeeswarar Temple, Saraswathi Mahal Library</p>
          <p><strong>Stay:</strong> Svatma Heritage Hotel</p>
        </div>

        <div className="day">
          <h3>Day 4: Thanjavur → Madurai</h3>
          <p><strong>Route:</strong> 190 km (~4 hrs)</p>
          <p><strong>Highlights:</strong> Meenakshi Amman Temple, Evening Aarti</p>
          <p><strong>Stay:</strong> Heritage Madurai</p>
        </div>

        <div className="day">
          <h3>Day 5: Madurai → Departure</h3>
          <p><strong>Morning:</strong> Visit Thirumalai Nayakkar Palace</p>
          <p><strong>Drop-off:</strong> Madurai Airport / Railway Station</p>
        </div>
      </section>

      

      {/* Travel Info */}
      <section className="info">
        <h2>Travel Information</h2>
        <ul>
          <li><strong>Best Season:</strong> November – March</li>
          <li><strong>Transport:</strong> AC Car / Tempo Traveller</li>
          <li><strong>Includes:</strong> Hotels, Daily Breakfast & Dinner, Temple Entry</li>
          <li><strong>Excludes:</strong> Flights, Personal Expenses</li>
        </ul>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Trip Gallery</h2>
        <div className="gallery-grid">
          <img src="/temple images/tm.jpg" alt="Shore Temple" />
          <img src="/temple images/Brihadeeswarar_temple.jpg" alt="Thanjavur" />
          <img src="/temple images/padmaswami.jpg" alt="Madurai" />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default TamilNaduPage;


