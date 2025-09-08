// src/components/HeroParallax.jsx
import React, { useRef } from "react";
import { motion } from "framer-motion";
import temple1 from "../assets/temple1.png";
import temple2 from "../assets/temple2.png";
import temple3 from "../assets/temple3use.png";
import mandala from "../assets/IthiMandala.png";
import "./HeroSection.css";

export default function HeroParallax() {
    const sectionRef = useRef(null);

    const SEMI_SIZE = 800;
    const RADIUS = SEMI_SIZE / 2 - 150;

    const angleLeft = 210;
    const angleCenter = 270;
    const angleRight = 330;

    const degToXY = (deg, radiusOffset = 0, xOffset = 0, yOffset = 0) => ({
        x: Math.cos((deg * Math.PI) / 180) * (RADIUS + radiusOffset) + xOffset,
        y: Math.sin((deg * Math.PI) / 180) * (RADIUS + radiusOffset) * -1 + yOffset,
    });

    const leftPos = degToXY(angleLeft, 0, -330, 250);
    const centerPos = degToXY(angleCenter, 0, -120, -450);
    const rightPos = degToXY(angleRight, 0, -52, -320);
    const mandalaPositions = [
        { x: -SEMI_SIZE / 2 + 750, y: -250 },  
        { x: -SEMI_SIZE / 2 - -200 + 100, y: 0 }, 
        { x: SEMI_SIZE / 2 - -250, y: -250 },  
        { x: SEMI_SIZE / 2 - (-SEMI_SIZE / 2 - 80 + 100), y: 0 },
    ];



    return (
        <section className="scroll-section" ref={sectionRef}>
            <div className="hero-wrapper">
                {mandalaPositions.map((pos, idx) => (
                    <motion.div
                        key={idx}
                        className="mandala-wrapper"
                        style={{ x: pos.x, y: pos.y }}
                    >
                        <motion.img
                            src={mandala}
                            alt={`Mandala ${idx + 1}`}
                            className="mandala"
                            style={{ width: 200, height: 200, opacity: 0.85 }}
                        />
                    </motion.div>
                ))}

                {/* Semicircle background */}
                <div
                    className="circle"
                    style={{
                        width: SEMI_SIZE,
                        height: SEMI_SIZE / 2,
                        transform: "translateX(-400px)",
                    }}
                    aria-hidden
                />


                {/* Arc center → temples */}
                <div
                    className="arc-center"
                    style={{
                        bottom: "100%",
                        transform: "translate(-50%, 50%)",
                    }}
                    aria-hidden
                >
                    {/* Temples */}
                    <motion.div className="temple-wrapper" style={{ x: leftPos.x, y: leftPos.y }}>
                        <motion.img src={temple1} alt="Temple 1" className="temple1" style={{ rotate: angleLeft + 90 }} />
                    </motion.div>

                    <motion.div className="temple-wrapper" style={{ x: centerPos.x, y: centerPos.y }}>
                        <motion.img src={temple2} alt="Temple 2" className="temple2" style={{ rotate: angleCenter + 90 }} />
                    </motion.div>

                    <motion.div className="temple-wrapper" style={{ x: rightPos.x, y: rightPos.y }}>
                        <motion.img src={temple3} alt="Temple 3" className="temple3" style={{ rotate: angleRight + 97 }} />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
