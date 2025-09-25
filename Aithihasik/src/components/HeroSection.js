"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import "./HeroSection.css";

import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";

const videos = [video1, video2, video3, video4, video5];

const videoData = [
  { heading: "India Gate", description: "War memorial of Delhi.", location: "Delhi" },
  { heading: "Gandikota", description: "India’s Grand Canyon.", location: "Andhra Pradesh" },
  { heading: "Aarti Ceremony", description: "Divine light ritual.", location: "Varanasi" },
  { heading: "Taj Mahal", description: "Symbol of eternal love.", location: "Agra" },
  { heading: "ISKCON Temple", description: "Spiritual hub of Krishna.", location: "Mumbai" }
];

export default function HeroVideoCarousel() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % videos.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <div className="hero-video-carousel">
      <div className="carousel-track">
        {videos.map((video, i) => {
          const position = (i - index + videos.length) % videos.length;

          let scale = 0.6;
          let zIndex = 0;
          let x = 0;
          let opacity = 0.5;

          if (position === 0) {
            scale = 1;
            zIndex = 3;
            x = 0;
            opacity = 1;
          } else if (position === 1) {
            x = 450;
            zIndex = 2;
            opacity = 0.7;
          } else if (position === videos.length - 1) {
            x = -450;
            zIndex = 2;
            opacity = 0.7;
          } else {
            opacity = 0;
          }

          return (
            <motion.div
              key={i}
              className="carousel-slide"
              animate={{ scale, x, opacity }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{ zIndex }}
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
                  className="video-texts"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h2 className="video-heading">{videoData[i].heading}</h2>
                  <p className="video-description">{videoData[i].description}</p>
                  <span className="video-location">{videoData[i].location}</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="carousel-arrows">
        <button className="arrow-btn" onClick={prevSlide}>
          ‹
        </button>
        <button className="arrow-btn" onClick={nextSlide}>
          ›
        </button>
      </div>
    </div>
  );
}
