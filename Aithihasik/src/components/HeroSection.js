// src/components/HeroParallax.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import temple1 from "../assets/temple1.png";
import temple2 from "../assets/temple2.png";
import temple3 from "../assets/temple3.png";
import "./HeroSection.css";

export default function HeroParallax() {
  const sectionRef = useRef(null);

  // pinned area: we will pin this section for 3 viewports (see CSS: .scroll-section height: 300vh)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // --- CONFIG (tweak these)
  const RADIUS = 260; // distance from center to temple (px)
  const SEMI_SIZE = 700; // diameter of the circle used to draw semicircle (px)

  // angles for each temple in degrees (start -> end), mapped across scroll progress [0..1]
  // leftmost -> rightmost across the top half of the circle (use degrees)
  const angleLeft = useTransform(scrollYProgress, [0, 1], [210, 330]); // left arc (210° -> 330°)
  const angleCenter = useTransform(scrollYProgress, [0, 1], [240, 300]); // center arc (240° -> 300°)
  const angleRight = useTransform(scrollYProgress, [0, 1], [270, 270]); // right small motion (static or slight)

  // To keep images upright, we rotate the image by negative of wrapper angle
  const negLeft = useTransform(angleLeft, (v) => -v);
  const negCenter = useTransform(angleCenter, (v) => -v);
  const negRight = useTransform(angleRight, (v) => -v);

  // Convert degrees -> x,y using useTransform on the angle motionValues
  // NOTE: useTransform runs on the MotionValue (angle), returning new MotionValues x,y
  const leftX = useTransform(angleLeft, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.cos(rad) * RADIUS;
  });
  const leftY = useTransform(angleLeft, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.sin(rad) * RADIUS * -1; // negative because CSS y grows downward
  });

  const centerX = useTransform(angleCenter, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.cos(rad) * RADIUS;
  });
  const centerY = useTransform(angleCenter, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.sin(rad) * RADIUS * -1;
  });

  const rightX = useTransform(angleRight, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.cos(rad) * RADIUS;
  });
  const rightY = useTransform(angleRight, (deg) => {
    const rad = (deg * Math.PI) / 180;
    return Math.sin(rad) * RADIUS * -1;
  });

  return (
    <section className="scroll-section" ref={sectionRef}>
      {/* hero wrapper is sticky (pinned) for scroll duration */}
      <div className="hero-wrapper">
        {/* circle (visual semicircle) - static */}
        <div
          className="circle"
          style={{
            width: SEMI_SIZE,
            height: SEMI_SIZE,
            marginLeft: `-${SEMI_SIZE / 2}px`, // center horizontally via left:50% in CSS
          }}
          aria-hidden
        />

        {/* arc-center: the geometric center of the circle (pivot) */}
        <div className="arc-center" aria-hidden>
          {/* Left temple wrapper: we translate x/y based on leftX/leftY */}
          <motion.div
            className="temple-wrapper"
            style={{ x: leftX, y: leftY }}
          >
            <motion.img
              src={temple1}
              alt="Temple 1"
              className="temple temple-small"
              // keep upright: rotate negative of wrapper angle
              style={{ rotate: negLeft }}
            />
          </motion.div>

          {/* Center temple */}
          <motion.div
            className="temple-wrapper"
            style={{ x: centerX, y: centerY }}
          >
            <motion.img
              src={temple2}
              alt="Temple 2"
              className="temple temple-large"
              style={{ rotate: negCenter }}
            />
          </motion.div>

          {/* Right temple */}
          <motion.div
            className="temple-wrapper"
            style={{ x: rightX, y: rightY }}
          >
            <motion.img
              src={temple3}
              alt="Temple 3"
              className="temple temple-small"
              style={{ rotate: negRight }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
