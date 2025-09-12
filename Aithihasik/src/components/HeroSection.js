// src/components/HeroParallax.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import temple1 from "../assets/temple1.png";
import temple2 from "../assets/temple2.png";
import temple3 from "../assets/temple3use.png";
import mandala from "../assets/IthiMandala.png";
import textImg from "../images/sihtext.png";
import "./HeroSection.css";

import gateLeft from "../assets/g10.png";
import gateRight from "../assets/g11.png";
import dancerLeft from "../assets/q1.png";
import dancerRight from "../assets/q2.png";


export default function HeroParallax() {
  const sectionRef = useRef(null);
  const controls = useAnimation();
  const [textVisible, setTextVisible] = useState(true);

  const SEMI_SIZE = 600;
  const RADIUS = SEMI_SIZE / 2 - 150;

  const angleLeft = 210;
  const angleCenter = 270;
  const angleRight = 330;

  const degToXY = (deg, radiusOffset = 0, xOffset = 0, yOffset = 0) => ({
    x: Math.cos((deg * Math.PI) / 180) * (RADIUS + radiusOffset) + xOffset,
    y: Math.sin((deg * Math.PI) / 180) * (RADIUS + radiusOffset) * -1 + yOffset,
  });

  const leftPos = degToXY(angleLeft, 0, -340, 420);
  const centerPos = degToXY(angleCenter, 0, -150, -150);
  const rightPos = degToXY(angleRight, 0, -87, -120);

  const MANDALA_SIZE = 300;

  const mandalaPositions = [
  { x: -SEMI_SIZE / 2 - -100, y: -350 }, // 1st mandala: left & up
  { x: -SEMI_SIZE / 2 - 200, y: 150 },  // 2nd mandala: left & up
  { x: SEMI_SIZE / 2 - 200, y: 150 }, // 3rd mandala: a little down

];


  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let progress = Math.min(Math.max(-rect.top / windowHeight, 0), 1);

      if (progress <= 1) {
        controls.start({
          scale: 0.4 + 0.8 * progress,
          transition: { type: "tween", ease: "easeOut", duration: 0.1 },
        });
      } else {
        setTextVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  return (
    <section className="scroll-section" ref={sectionRef}>
      <div className="hero-wrapper">
        {mandalaPositions.map((pos, idx) => (
          <motion.div
            key={idx}
            className="mandala-wrapper"
            style={{
              x: pos.x,
              y: pos.y,
              position: "absolute", 
            }}
          >
           <motion.img
  src={mandala}
  alt={`Mandala ${idx + 1}`}
  style={{
    width: MANDALA_SIZE,
    height: MANDALA_SIZE,
    opacity: 0.7,
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
  }}
  animate={{ rotate: 360 }}   // Add this line
  transition={{ repeat: Infinity, duration: 20, ease: "linear" }} // Add this line
/>

              
          </motion.div>
        ))}

        {/* Circle / Semicircle */}
        <div
          className="circle"
          style={{
            width: SEMI_SIZE,
            height: SEMI_SIZE / 2,
            transform: "translateX(-50px) translateY(50px)",
          }}
          aria-hidden
        />

        {/* SIH TEXT */}
        <motion.img
          src={textImg}
          alt="SIH Text"
          initial={{ scale: 0.4 }}
          animate={controls}
          style={{
            position: "absolute",
            left: "16%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 5,
          }}
        />

        {/* Temples */}
        <div className="arc-center" style={{ bottom: "100%", transform: "translate(-50%, 50%)" }}>
          <motion.div className="temple-wrapper" style={{ x: leftPos.x, y: leftPos.y }}>
            <motion.img src={temple1} alt="Temple 1" style={{ rotate: angleLeft + 90, width: 220, height: "auto" }} />
          </motion.div>
          <motion.div className="temple-wrapper" style={{ x: centerPos.x, y: centerPos.y }}>
            <motion.img src={temple2} alt="Temple 2" style={{ rotate: angleCenter + 90, width: 220, height: "auto" }} />
          </motion.div>
          <motion.div className="temple-wrapper" style={{ x: rightPos.x, y: rightPos.y }}>
            <motion.img src={temple3} alt="Temple 3" style={{ rotate: angleRight + 95, width: 520, height: "auto" }} />
          </motion.div>
        </div>
        {/* LEFT GATE + DANCER */}
<motion.div
  className="gate-left"
  animate={{ y: [0, -10, 0, 10, 0] }}
  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
>
  <img src={gateLeft} alt="Gate Left" className="gate-img" />
  <motion.img
    src={dancerLeft}
    alt="Dancer Left"
    className="dancer-img"
    animate={{ rotate: [0, 3, 0, -3, 0] }}
    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
  />
</motion.div>

{/* RIGHT GATE + DANCER */}
<motion.div
  className="gate-right"
  animate={{ y: [0, -10, 0, 10, 0] }}
  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
>
  <img src={gateRight} alt="Gate Right" className="gate-img" />
  <motion.img
    src={dancerRight}
    alt="Dancer Right"
    className="dancer-img"
    animate={{ rotate: [0, -3, 0, 3, 0] }}
    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
  />
</motion.div>

      </div>
    </section>
  );
}