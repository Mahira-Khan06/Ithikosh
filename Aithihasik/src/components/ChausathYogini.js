import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import C1 from "../images/C1.jpeg";     
import C2 from "../images/C2.png";     
import "./ChausathYogini.css";
import Navbar from "./navbar.js";


const ChausathYogini = () => {
  const navigate = useNavigate();

  return ( 
    <> 
    <div className ="banner">
    </div>
    <div className="temple-page">
      <Navbar />
      <section className="temple-custom-hero">
        <div className="temple-hero-left">
          <h1>Chausath Yogini Temple</h1>
          <p className="temple-subtitle">Morena, Madhya Pradesh</p>
          <button className="gradient-btn">
            <a
              href="https://www.google.com/maps?q=26.43679,78.23522"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 View on Map
            </a>
          </button>
        </div>
        <div className="temple-hero-right">
          <img src={C1} alt="Chausath Yogini Temple" />
        </div>
      </section>

      <section className="temple-about">
        <h2>About</h2>
        <p>
          The Chausath Yogini Temple, Mitaoli, also known as Ekattarso Mahadeva
          Temple, is an 11th-century temple in Morena district, Madhya Pradesh.
          Built during the Kachchhapaghata reign, it is one of the
          well-preserved Yogini temples in India. The temple consists of a
          circular wall with 65 chambers — for 64 Yoginis and the goddess Devi —
          and an open mandapa in the centre, sacred to Shiva.
        </p>
      </section>


      <section className="temple-history">
        <div className="temple-history-img">
          <img src={C2} alt="Temple History" />
        </div>
        <div className="temple-history-content">
          <h2>History</h2>
          <p>
            Located in Mitaoli village, Morena, this temple is dated to 1323 CE
            (Vikram Samvat 1383) as per an inscription. It was built by the
            Kachchhapaghata king Devapala (c. 1055–1075). Tradition says it was
            once a centre of education in astrology and mathematics based on the
            Sun’s movements.
          </p>
        </div>
      </section>

      <section className="temple-blogs">
        <h2>Explore More</h2>
        <ul>
          <li>
            <a
              href="https://taleof2backpackers.com/chausath-yogini-temple-mitawali-morena/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tale of 2 Backpackers
            </a>
          </li>
          <li>
            <a
              href="https://backpackersnovel.in/2019/03/22/mitaoli/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Backpackers Novel
            </a>
          </li>
          <li>
            <a
              href="https://en.wikipedia.org/wiki/Chausath_Yogini_Temple,_Mitaoli?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wikipedia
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

export default ChausathYogini;
