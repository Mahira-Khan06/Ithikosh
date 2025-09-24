import React from "react";
import Navbar from "./navbar";
import "./ItineraryPage.css";
import Footer from "./Footer";

const UttarakhandPage = () => {
  return (
    <div className="itinerary-page">
    <Navbar fixed={true} />
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: "url('/temple images/uttrakhand.jpg')" }}>
        <div className="hero-overlay">
          <h1>Uttarakhand Himalaya Escape</h1>
          <p className="route">Rishikesh → Haridwar → Kedarnath → Auli</p>
          <p className="price">₹40,000 | 2–6 People</p>
          <button className="book-btn">Book Now</button>
        </div>
      </section>

      {/* Overview */}
      <section className="overview">
        <h2>Overview</h2>
        <p>
          Uttarakhand, the "Land of Gods", is a blend of spiritual awakening,
          natural beauty, and thrilling adventure. This itinerary takes you
          through the ashrams of Rishikesh, the ghats of Haridwar, the sacred
          Kedarnath trek, and the snow-clad meadows of Auli. Perfect for
          pilgrims, adventure seekers, and nature lovers alike.
        </p>
      </section>

      {/* Day Plan */}
      <section className="day-plan">
        <h2>Day by Day Itinerary</h2>

        <div className="day">
          <h3>Day 1: Arrival at Rishikesh</h3>
          <p><strong>Highlights:</strong> Ganga Aarti at Triveni Ghat, Ram Jhula, Laxman Jhula</p>
          <p><strong>Stay:</strong> Divine Resort Rishikesh</p>
        </div>

        <div className="day">
          <h3>Day 2: Rishikesh → Haridwar</h3>
          <p><strong>Route:</strong> 30 km (~1 hr)</p>
          <p><strong>Highlights:</strong> Har Ki Pauri Aarti, Mansa Devi Temple</p>
          <p><strong>Stay:</strong> Hotel Ganga Lahari, Haridwar</p>
        </div>

        <div className="day">
          <h3>Day 3: Haridwar → Kedarnath Trek</h3>
          <p><strong>Route:</strong> Haridwar – Gaurikund – Kedarnath Trek (16 km)</p>
          <p><strong>Highlights:</strong> Kedarnath Temple Darshan</p>
          <p><strong>Stay:</strong> GMVN Guest House, Kedarnath</p>
        </div>

        <div className="day">
          <h3>Day 4: Kedarnath → Auli</h3>
          <p><strong>Route:</strong> 220 km (~7 hrs)</p>
          <p><strong>Highlights:</strong> Cable car ride, Skiing (seasonal), Himalayan Views</p>
          <p><strong>Stay:</strong> The Tattva Resort Auli</p>
        </div>

        <div className="day">
          <h3>Day 5: Departure from Auli</h3>
          <p><strong>Morning:</strong> Sunrise view of Nanda Devi</p>
          <p><strong>Drive Back:</strong> To Dehradun Airport (280 km, ~8 hrs)</p>
        </div>
      </section>

      

      {/* Info */}
      <section className="info">
        <h2>Travel Information</h2>
        <ul>
          <li><strong>Best Season:</strong> March – June & October – February</li>
          <li><strong>Transport:</strong> Car, Trekking, Cable Car</li>
          <li><strong>Includes:</strong> Hotels, Meals, Trek Permits, Transfers</li>
          <li><strong>Excludes:</strong> Flights, Personal Expenses, Pony/Helicopter to Kedarnath</li>
        </ul>
      </section>

      {/* Gallery */}
      <section className="gallery">
        <h2>Trip Gallery</h2>
        <div className="gallery-grid">
          <img src="/temple images/uk2.jpg" alt="Rishikesh" />
          <img src="/temple images/uk3.jpg" alt="Haridwar" />
          <img src="/temple images/uk4.jpg" alt="Kedarnath" />
          <img src="/temple images/uttrakhand.jpg" alt="Auli" />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default UttarakhandPage;

