import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import B1 from "../images/B1.jpeg";     
import B2 from "../images/B2.jpeg";     
import "./Bhojeshwar.css";
import Navbar from "./navbar.js";

const Bhojeshwar = () => {
  const navigate = useNavigate();

  return (
  <>
    <div className ="banner">
    </div>
    <div className="temple-page">
      <Navbar />

      <section className="temple-custom-hero">
        <div className="temple-hero-left">
          <h1>Bhojeshwar Temple</h1>
          <p className="temple-subtitle">Bhojpur, Madhya Pradesh</p>
          <button className="gradient-btn">
            <a
              href="https://www.google.com/maps?q=23.1003,77.5797"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 View on Map
            </a>
          </button>
        </div>
        <div className="temple-hero-right">
          <img src={B1} alt="Bhojeshwar Temple" />
        </div>
      </section>

      <section className="temple-about">
        <h2>About</h2>
        <p>
          The Bhojeshwar Temple (IAST: Bhojeśvara) is an incomplete Hindu temple 
          in Bhojpur village, Madhya Pradesh. Dedicated to Lord Shiva, it houses 
          a massive 7.5-foot (2.3 m) lingam in its sanctum. Construction began 
          in the 11th century under Paramara king Bhoja but was abandoned, leaving 
          engravings, mason’s marks, and unfinished materials that reveal 11th-century 
          temple construction techniques. It is a Monument of National Importance 
          by the ASI.
        </p>
      </section>

      <section className="temple-history">
        <div className="temple-history-img">
          <img src={B2} alt="Temple History" />
        </div>
        <div className="temple-history-content">
          <h2>History</h2>
          <p>
            The temple is attributed to 11th-century Paramara king Bhoja. Though 
            unfinished, evidence such as sculptures and mason's marks date it to 
            mid-11th century. Bhoja’s reign included construction of multiple Shiva 
            temples and large dams creating a reservoir near the temple. Bhojeshwar 
            Temple stands as the only surviving shrine reliably linked to Bhoja, 
            showcasing his architectural ambitions and regional influence.
          </p>
        </div>
      </section>

      <section className="temple-blogs">
        <h2>Explore More</h2>
        <ul>
          <li>
            <a
              href="https://blog.dharmikvibes.com/p/bhojeshwar-temple-bhojpur-the-somnath-of-east-madhyapradesh-temple?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dharmik Vibes
            </a>
          </li>
          <li>
            <a
              href="https://packthebacks.home.blog/2019/04/11/bhojeshwar-temple/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pack the Backs
            </a>
          </li>
        </ul>
      </section>

      <div className="temple-back">
        <button className="gradient-btn" onClick={() => navigate("/")}>
          ← Back to Explore
        </button>
      </div>

      <Footer />
    </div>
    </>
  );
};

export default Bhojeshwar;
