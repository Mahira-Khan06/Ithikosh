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
    <div className="page-wrapper">
    <Navbar fixed={true} />
    <br/>
    <br/>
    <h1 className="customize-title">Make your own Itinerary</h1>
    <p>Tailor your travel experience to your preferences</p>
    <div className="customize-container">
      <div className="customize-wrapper">
        {/* Left - Form */}
        <form className="customize-form" onSubmit={handleSubmit}>
          <label>
            Select Region:
            <select name="region" value={formData.region} onChange={handleChange}>
              <option value="">-- Choose Region --</option>
              <option value="North India">North India</option>
              <option value="South India">South India</option>
              <option value="West India">West India</option>
              <option value="East India">East India</option>
            </select>
          </label>

          <label>
            Number of People:
            <input
              type="number"
              name="people"
              min="1"
              max="10"
              value={formData.people}
              onChange={handleChange}
            />
          </label>

          <label>
            Budget (₹):
            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="e.g., 40,000"
            />
          </label>

          <label>
            Start Date:
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
            />
          </label>

          <label>
            End Date:
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </label>

          <fieldset>
            <legend>Choose Interests:</legend>
            <div className="interests">
              {interestsList.map((item) => (
                <label key={item} className="interest-option">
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

          <button type="submit" className="submit-btn">Save Itinerary</button>
        </form>

        {/* Right - Preview */}
        <div className="preview-card">
          <h2>Your Selection</h2>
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
