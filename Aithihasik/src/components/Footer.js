import React from "react";
import { useLocation } from "react-router-dom";
import "./Footer.css";
import { FaPhone, FaEnvelope, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

import footImage from "../assets/foot.png"; 
import p1 from "../assets/p1.png"; 
import p3 from "../assets/p3.png";
import f2 from "../assets/f2.png"; 
import p2 from "../assets/p2.png"; 
import f3 from "../assets/f3.png"; 
import f4 from "../assets/f4.png"; 
import mandalaA from "../assets/mandalaA.png";

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <footer className={`footer ${isHome ? "footer-home" : "footer-inner-page"}`}>
      {/* ✅ Decorative Top Center Arch Image (only homepage) */}
      {isHome && <img src={footImage} alt="Temple design" className="footer-arch" />}

      {/* ✅ Side Decorative Images (only homepage) */}
      {isHome && (
        <>
          <img src={p1} alt="Ram ji design" className="footer-left-img" />
          <img src={p3} alt="Side design" className="footer-p3" />
          <img src={f2} alt="F2 design" className="footer-f2" />
          <img src={p2} alt="P2 design" className="footer-p2" />
          <img src={f3} alt="F3 design" className="footer-f3" />
          <img src={f4} alt="F4 design" className="footer-f4" />
          <img src={mandalaA} alt="Mandala Left" className="mandala mandala-left" />
          <img src={mandalaA} alt="Mandala Right" className="mandala mandala-right" />
        </>
      )}

      {/* Inner Content */}
      <div className="footer-inner">
        <div className="footer-title">Ithikosh</div>

        <div className="footer-content">
          {/* Links Section */}
          <div className="footer-section">
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Why Us</li>
              <li>FAQ</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p><FaPhone /> +91 98765 43210</p>
            <p><FaEnvelope /> support@ithikosh.com</p>
          </div>

          {/* Social Section */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <p><FaGithub /> GitHub</p>
            <p><FaLinkedin /> LinkedIn</p>
            <p><FaInstagram /> Instagram</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
