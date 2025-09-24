"use client";

import React, {useState} from "react";
import {motion, AnimatePresence} from "framer-motion";
import "./HeroSection.css";

import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";

const videos = [video1, video2, video3, video4, video5];
const texts = [
  "Timeless Heritage, Eternal Stories",
  "Echoes of the Past in Every Stone",
  "Where History Meets the Present",
  "Preserving the Soul of Culture",
  "Discover, Relive, Remember",
];

export default function HeroVideoCarousel() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % videos.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <div className="hero-video-carousel">
      <div className="carousel-track">
        {videos.map((video, i) => {
          const position = (i - index + videos.length) % videos.length;

          let scale = 0.6;
          let zIndex = 0;
          let x = "0%";
          let opacity = 0.5;

          if (position === 0) { 
            // Center video
            scale = 1;
            zIndex = 3;
            x = "0%";
            opacity = 1;
          } else if (position === 1) { 
            // Right side
            x = "45%";
            zIndex = 2;
            opacity = 0.7;
          } else if (position === videos.length - 1) { 
            // Left side
            x = "-45%";
            zIndex = 2;
            opacity = 0.7;
          } else {
            opacity = 0;
          }

          return (
            <motion.div
              key={i}
              className="carousel-slide"
              animate={{scale, x, opacity}}
              transition={{duration: 0.9, ease: "easeInOut"}}
              style={{zIndex}}
            >
              <video
                src={video}
                autoPlay
                muted
                loop
                playsInline
                className="carousel-video"
              />
              {position === 0 && (
                <motion.div
                  className="video-text"
                  initial={{opacity: 0, y: 30}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.8, ease: "easeOut"}}
                >
                  {texts[i]}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="carousel-arrows">
        <button className="arrow-btn" onClick={prevSlide}>‹</button>
        <button className="arrow-btn" onClick={nextSlide}>›</button>
      </div>
    </div>
  );
}
