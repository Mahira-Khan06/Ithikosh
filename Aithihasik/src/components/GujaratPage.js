import React from "react";
import Navbar from "./navbar";
import "./ItineraryPage.css";
import Footer from "./Footer";

const GujaratPage = () => {
  return (
    <div className="itinerary-page">
    <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="hero"  style={{ backgroundImage:  `url("/temple images/guj3.jpg")` }}>
        <div className="hero-overlay">
          <h1>Gujarat Heritage & Culture</h1>
          <p className="route">Ahmedabad → Somnath → Gir → Dwarka</p>
          <p className="price">₹38,000 | 2–6 People</p>
          <button className="book-btn">Book Now</button>
        </div>
      </section>

      {/* Overview */}
      <section className="overview">
        <h2>Overview</h2>
        <p>
          Embark on a cultural and spiritual journey across Gujarat, where
          centuries-old temples meet modern cities and the call of the wild
          echoes through Gir National Park. From the bustling streets of
          Ahmedabad to the divine coast of Somnath and Dwarka, this itinerary
          blends history, heritage, and natural wonders. Expect comfortable
          stays, delicious Gujarati cuisine, and seamless travel experiences
          with curated vehicles and guides.
        </p>
      </section>

      {/* Day by Day Plan */}
      <section className="day-plan">
        <h2>Day by Day Itinerary</h2>
        <div className="day">
          <h3>Day 1: Arrival in Ahmedabad</h3>
          <p><strong>Time:</strong> Morning Arrival</p>
          <p><strong>Highlights:</strong> Sabarmati Ashram, Sidi Saiyyed Mosque</p>
          <p><strong>Meals:</strong> Dinner at Agashiye</p>
          <p><strong>Stay:</strong> House of MG (Luxury Heritage Hotel)</p>
          <p><strong>Transport:</strong> Private AC Car</p>
        </div>
        <div className="day">
          <h3>Day 2: Ahmedabad → Somnath</h3>
          <p><strong>Route:</strong> Ahmedabad – Somnath (410 km, 7 hrs)</p>
          <p><strong>Highlights:</strong> Somnath Temple Evening Aarti</p>
          <p><strong>Meals:</strong> Gujarati Thali Lunch En-route</p>
          <p><strong>Stay:</strong> Lords Inn Somnath</p>
        </div>
        <div className="day">
          <h3>Day 3: Somnath → Gir National Park</h3>
          <p><strong>Route:</strong> Somnath – Gir (65 km, 1.5 hrs)</p>
          <p><strong>Highlights:</strong> Gir Safari (Asiatic Lions)</p>
          <p><strong>Stay:</strong> Fern Gir Forest Resort</p>
        </div>
        <div className="day">
          <h3>Day 4: Gir → Dwarka</h3>
          <p><strong>Route:</strong> Gir – Dwarka (300 km, 6 hrs)</p>
          <p><strong>Highlights:</strong> Dwarkadhish Temple Darshan</p>
          <p><strong>Stay:</strong> Dwarkadhish Lords Eco Inn</p>
        </div>
        <div className="day">
          <h3>Day 5: Departure</h3>
          <p><strong>Route:</strong> Dwarka – Ahmedabad (450 km, 8 hrs)</p>
          <p><strong>Meals:</strong> Breakfast & Packed Snacks</p>
        </div>
      </section>

      {/* Travel Info */}
      <section className="info">
        <h2>Travel Information</h2>
        <ul>
          <li><strong>Best Season:</strong> October – March</li>
          <li><strong>Vehicles:</strong> AC Innova / Tempo Traveller</li>
          <li><strong>Includes:</strong> Hotels, Transfers, Safari Permits, Breakfast</li>
          <li><strong>Excludes:</strong> Flights, Personal Expenses</li>
        </ul>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Trip Gallery</h2>
        <div className="gallery-grid">
          <img src="/temple images/guj2.jpg" alt="Somnath" />
          <img src="/temple images/guj3.jpg" alt="Gir Safari" />
          <img src="/temple images/gujarat1.jpg" alt="Dwarka" />
          <img src="/temple images/guj3.jpg" alt="Ahmedabad" />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default GujaratPage;

