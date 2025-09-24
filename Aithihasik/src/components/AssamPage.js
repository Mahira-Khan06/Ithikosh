import React from "react";
import Navbar from "./navbar";
import "./ItineraryPage.css";
import Footer from "./Footer";

const AssamPage = () => {
  return (
    <div className="itinerary-page">
    <Navbar fixed={true} />
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: "url('/temple images/assam.jpg')" }}>
        <div className="hero-overlay">
          <h1>Assam Tea & Temples</h1>
          <p className="route">Guwahati → Kaziranga → Majuli</p>
          <p className="price">₹36,000 | 2–4 People</p>
          <button className="book-btn">Book Now</button>
        </div>
      </section>

      {/* Overview */}
      <section className="overview">
        <h2>Overview</h2>
        <p>
          Assam offers a rich mix of spirituality, wildlife, and serenity.
          From the holy Kamakhya Temple in Guwahati to the UNESCO-listed
          Kaziranga National Park and the river island of Majuli, this
          itinerary balances culture, nature, and relaxation. Sip fresh
          Assamese tea, witness one-horned rhinos, and immerse yourself in
          the Satra culture of Majuli.
        </p>
      </section>

      {/* Day Plan */}
      <section className="day-plan">
        <h2>Day by Day Itinerary</h2>

        <div className="day">
          <h3>Day 1: Arrival at Guwahati</h3>
          <p><strong>Highlights:</strong> Kamakhya Temple, Brahmaputra River Cruise</p>
          <p><strong>Stay:</strong> Vivanta Guwahati</p>
        </div>

        <div className="day">
          <h3>Day 2: Guwahati → Kaziranga</h3>
          <p><strong>Route:</strong> 200 km (~5 hrs)</p>
          <p><strong>Highlights:</strong> Evening tribal dance at resort</p>
          <p><strong>Stay:</strong> Iora Retreat Kaziranga</p>
        </div>

        <div className="day">
          <h3>Day 3: Kaziranga Safari</h3>
          <p><strong>Morning:</strong> Jeep Safari – spot one-horned rhinos</p>
          <p><strong>Afternoon:</strong> Elephant Safari in western range</p>
          <p><strong>Stay:</strong> Iora Retreat Kaziranga</p>
        </div>

        <div className="day">
          <h3>Day 4: Kaziranga → Majuli</h3>
          <p><strong>Route:</strong> Ferry ride to Majuli (4 hrs)</p>
          <p><strong>Highlights:</strong> Satra visit, mask-making village</p>
          <p><strong>Stay:</strong> Eco Cottages in Majuli</p>
        </div>

        <div className="day">
          <h3>Day 5: Majuli → Guwahati</h3>
          <p><strong>Morning:</strong> Village walk, tea garden visit</p>
          <p><strong>Drive Back:</strong> To Guwahati (6 hrs)</p>
        </div>
      </section>


      {/* Info */}
      <section className="info">
        <h2>Travel Information</h2>
        <ul>
          <li><strong>Best Season:</strong> November – April</li>
          <li><strong>Transport:</strong> AC Car, Jeep, Ferry</li>
          <li><strong>Includes:</strong> Hotels, Breakfast & Dinner, Safari Permits</li>
          <li><strong>Excludes:</strong> Flights, Alcohol, Personal Expenses</li>
        </ul>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Trip Gallery</h2>
        <div className="gallery-grid">
          <img src="/temple images/assam2.jpg" alt="Kaziranga" />
          <img src="/temple images/assam3.jpg" alt="Majuli" />
          <img src="/temple images/assam.jpg" alt="Kamakhya Temple" />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AssamPage;
