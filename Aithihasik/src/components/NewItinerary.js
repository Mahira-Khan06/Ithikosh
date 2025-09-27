import React, { useState } from "react";
import "./NewItinerary.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Navbar from "./navbar";
import Footer from "./Footer";

export default function NewItinerary() {
  const [formData, setFormData] = useState({
    region: "",
    people: 2,
    budget: "",
    startDate: "",
    endDate: "",
    interests: [],
  });

  const interestsList = ["Temples", "Wildlife", "Beaches", "Adventure", "Culture"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckbox = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  alert("Your itinerary has been saved!");
  console.log("Itinerary saved:", formData);
};

  const downloadPDF = (data) => {
  const doc = new jsPDF();

  // Title
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  doc.text("Your Custom Itinerary", 105, 20, { align: "center" });

  // Table with details
  doc.setFont("times", "normal");
  doc.setFontSize(12);
  autoTable(doc, {
    startY: 40,
    head: [["Field", "Details"]],
    body: [
      ["Region", data.region || "Not selected"],
      ["People", data.people || "Not set"],
      ["Budget", data.budget || "Not set"],
      ["Dates", `${data.startDate || "?"} → ${data.endDate || "?"}`],
      ["Interests", data.interests.length > 0 ? data.interests.join(", ") : "None"],
    ],
  });

  // Save PDF
  doc.save("My_Itinerary.pdf");
};


  return (
    <div className="new-itinerary-page">
      <Navbar fixed={true} />
      <br/>
      <br/>
      <br/>
      <br/>
      <h1 className="new-itinerary-title">Make your own Itinerary</h1>
      <p className="new-itinerary-subtitle">Tailor your travel experience to your preferences</p>

      <div className="new-itinerary-container">
        <div className="new-itinerary-wrapper">
          
          {/* Left - Form */}
          <form className="new-itinerary-form" onSubmit={handleSubmit}>
            <label className="new-itinerary-label">
              Select Region:
              <select
                name="region"
                value={formData.region}
                onChange={handleChange}
                className="new-itinerary-select"
              >
                <option value="">-- Choose Region --</option>
                <option value="North India">North India</option>
                <option value="South India">South India</option>
                <option value="West India">West India</option>
                <option value="East India">East India</option>
              </select>
            </label>

            <label className="new-itinerary-label">
              Number of People:
              <input
                type="number"
                name="people"
                min="1"
                max="10"
                value={formData.people}
                onChange={handleChange}
                className="new-itinerary-input"
              />
            </label>

            <label className="new-itinerary-label">
              Budget (₹):
              <input
                type="text"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="e.g., 40,000"
                className="new-itinerary-input"
              />
            </label>

            <label className="new-itinerary-label">
              Start Date:
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="new-itinerary-input"
              />
            </label>

            <label className="new-itinerary-label">
              End Date:
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="new-itinerary-input"
              />
            </label>

            <fieldset className="new-itinerary-fieldset">
              <legend className="new-itinerary-legend">Choose Interests:</legend>
              <div className="new-itinerary-interests">
                {interestsList.map((item) => (
                  <label key={item} className="new-itinerary-interest-option">
                    <input
                      type="checkbox"
                      checked={formData.interests.includes(item)}
                      onChange={() => handleCheckbox(item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="new-itinerary-submit-btn">
              Save Customization
            </button>
          </form>

          {/* Right - Preview */}
          <div className="new-itinerary-preview-card">
            <h2 className="new-itinerary-preview-title">Your Selection</h2>
            <p><b>Region:</b> {formData.region || "Not selected"}</p>
            <p><b>People:</b> {formData.people}</p>
            <p><b>Budget:</b> {formData.budget || "Not set"}</p>
            <p><b>Dates:</b> {formData.startDate || "?"} → {formData.endDate || "?"}</p>
            <p><b>Interests:</b> {formData.interests.length > 0 ? formData.interests.join(", ") : "None"}</p>
            <br/>
            <button className="download" onClick={() => downloadPDF(formData)}>
            Download PDF
            </button>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
