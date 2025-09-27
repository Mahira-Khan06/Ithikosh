import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./CustomizePage.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Navbar from "./navbar";
import Footer from "./Footer";


const itineraries = {
  gujarat: {
    title: "Gujarat Heritage & Culture",
    region: "West India",
    route: "Ahmedabad → Somnath → Gir → Dwarka",
    price: "₹38,000",
    people: 4,
    description: "Experience temples, wildlife, and coastal heritage.",
    tags: ["Gir Safari", "Somnath Temple", "Dwarka"],
    startDate: "2025-11-10",
    endDate: "2025-11-20",
  },
  tamilnadu: {
    title: "Tamil Nadu Temple Trail",
    region: "South India",
    route: "Chennai → Mahabalipuram → Thanjavur → Madurai",
    price: "₹42,000",
    people: 3,
    description: "Dravidian temple architecture and cultural heritage.",
    tags: ["Meenakshi Temple", "Brihadeeswarar", "Mahabalipuram"],
    startDate: "2025-12-05",
    endDate: "2025-12-15",
  },
  assam: {
    title: "Assam Tea & Temples",
    region: "East India",
    route: "Guwahati → Kaziranga → Majuli",
    price: "₹36,000",
    people: 2,
    description: "Explore tea gardens and Kaziranga’s wildlife.",
    tags: ["Kaziranga Safari", "Kamakhya Temple", "Majuli Island"],
    startDate: "2025-10-10",
    endDate: "2025-10-18",
  },
  uttarakhand: {
    title: "Uttarakhand Himalaya Escape",
    region: "North India",
    route: "Rishikesh → Haridwar → Kedarnath → Auli",
    price: "₹40,000",
    people: 5,
    description: "Spirituality, adventure, and Himalayan landscapes.",
    tags: ["Rishikesh Yoga", "Kedarnath Trek", "Auli Snow"],
    startDate: "2025-11-01",
    endDate: "2025-11-12",
  },
};


const downloadPDF = (item) => {
  const doc = new jsPDF();

  // Title
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  doc.text(item.title, 105, 20, { align: "center" });

  // Table with details
  doc.setFont("times", "normal");
  doc.setFontSize(12);
  autoTable(doc, {
    startY: 40,
    body: [
      ["Route", item.route],
      ["Price", item.price],
      ["People", item.people],
      ["Description", item.description],
      ["Tags", item.tags.join(", ")],
    ],
  });

  // Save PDF
  doc.save(`${item.title}.pdf`);
};



export default function CustomizePage() {
  const { state } = useParams();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (state && itineraries[state]) {
      setFormData(itineraries[state]);
    }
  }, [state]);

  if (!formData) {
    return <h2>Itinerary not found</h2>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="page-wrapper">
        <Navbar fixed={true} />
    
        <img 
        src={formData.image || "/temple images/culturalheritage.webp"} 
        alt={formData.title} 
        className="hero-image"
        />
        
        <h1 className="customize-title">CUSTOMIZE GUJARAT HERITAGE & CULTURE</h1>
    
    <div className="customize-container">

      <form className="customize-form">
        <label>
          Title:
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </label>

        <label>
          Region:
          <input
            type="text"
            name="region"
            value={formData.region}
            onChange={handleChange}
          />
        </label>

        <label>
          Route:
          <input
            type="text"
            name="route"
            value={formData.route}
            onChange={handleChange}
          />
        </label>

        <label>
          People:
          <input
            type="number"
            name="people"
            value={formData.people}
            onChange={handleChange}
          />
        </label>

        <label>
          Price:
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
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

        <label>
          Description:
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </label>
      </form>

      {/* Live Preview */}
      <div className="preview-card">
        <h2>Preview</h2>
        <p><b>Title:</b> {formData.title}</p>
        <p><b>Region:</b> {formData.region}</p>
        <p><b>Route:</b> {formData.route}</p>
        <p><b>People:</b> {formData.people}</p>
        <p><b>Price:</b> {formData.price}</p>
        <p><b>Dates:</b> {formData.startDate} → {formData.endDate}</p>
        <p><b>Description:</b> {formData.description}</p>
        <br/>
        <button className="customize-btn">Customize & Save</button>
        <br/>
        <br/>
        <button className="download" onClick={() => downloadPDF(formData)}>
        Download PDF
        </button>


      </div>
    </div>
    <Footer />
    </div>
  );
}
