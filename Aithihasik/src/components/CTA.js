import React, { useState } from "react";
import g7 from "../assets/g7.png";
import g8 from "../assets/g8.png";
import g9 from "../assets/g9.png"; // background for form section
import "./CTA.css";

const CTA = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="cta-section">
      {!showForm ? (
        <div className="cta-container">
          <div className="cta-heading-wrapper">
            <img src={g7} alt="Left Heritage" className="cta-image-left" />
            <h2 className="cta-heading">JOIN ITHIKOSH</h2>
            <img src={g8} alt="Right Heritage" className="cta-image-right" />
          </div>
          <p className="cta-tagline">
            Join Ithikosh as a contributor and uncover the stories of India’s lesser-known temples and heritage sites.
            Share your knowledge, photographs, and research to support local communities and cultural preservation.
            Your contributions will help inspire tourism, awareness, and conservation efforts.
            Become a part of a growing community dedicated to preserving India’s rich history today.
          </p>
          <button
            className="cta-main-btn"
            onClick={() => setShowForm(true)}
          >
            Join as a Contributor
          </button>
        </div>
      ) : (
        <div
          className="contributor-form-container"
          style={{ backgroundImage: `url(${g9})` }}
        >
          <form className="contributor-form">
            <h3>Contributor Form</h3>

            <label>Name</label>
            <input type="text" placeholder="Your Full Name" required />

            <label>Email</label>
            <input type="email" placeholder="Your Email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Your Phone Number" required />

            <label>City / State</label>
            <input type="text" placeholder="City, State" required />

            <label>Expertise / Interest</label>
            <input type="text" placeholder="E.g. History, Photography..." />

            <label>Why do you want to contribute?</label>
            <textarea placeholder="Your message..." rows="5" />

            <button type="submit">Submit</button>
            <button
              type="button"
              className="form-back-btn"
              onClick={() => setShowForm(false)}
            >
              ← Back
            </button>
          </form>
        </div>
      )}
    </section>
  );
};

export default CTA;
