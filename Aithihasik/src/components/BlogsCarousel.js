"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IconArrowNarrowLeft, IconArrowNarrowRight } from "@tabler/icons-react";
import { Link } from "react-router-dom"; 
import "./BlogsCarousel.css";

const AUTOPLAY_INTERVAL = 3500;

const BlogsCarousel = ({ items }) => {
    const carouselRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScrollability = () => {
        if (!carouselRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    };

    const scrollByAmount = (amount) => {
        carouselRef.current?.scrollBy({ left: amount, behavior: "smooth" });
    };

    const scrollLeft = () => scrollByAmount(-350);
    const scrollRight = () => scrollByAmount(350);

    // Autoplay
    useEffect(() => {
        const interval = setInterval(() => {
            if (carouselRef.current) {
                if (carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth - carouselRef.current.clientWidth) {
                    carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    scrollRight();
                }
                checkScrollability();
            }
        }, AUTOPLAY_INTERVAL);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        checkScrollability();
        window.addEventListener("resize", checkScrollability);
        return () => window.removeEventListener("resize", checkScrollability);
    }, []);

    // Function to get route based on category
    const getRoute = (item) => {
        const id = item.siteId || item.title.toLowerCase().replace(/\s+/g, "-");
        switch (item.category.toLowerCase()) {
            case "temple": return `/temples/${id}`;
            case "monument": return `/monuments/${id}`;
            case "museum": return `/museums/${id}`;
            default: return "/";
        }
    };

    return (
        <div className="blogs-carousel-wrapper">
            <div className="blogs-carousel" ref={carouselRef} onScroll={checkScrollability}>
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        className="blogs-carousel-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 * index }}
                        onMouseMove={(e) => {
                            const card = e.currentTarget;  
                            const rect = card.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            const rotateX = ((y / rect.height) - 0.5) * 20;
                            const rotateY = ((x / rect.width) - 0.5) * 20;
                            card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
                        }}
                    >
                        <img src={item.src} alt={item.title} className="blogs-carousel-image" />
                        <div className="blogs-carousel-overlay">
                            <p className="blogs-carousel-category">{item.category}</p>
                            <p className="blogs-carousel-title">{item.title}</p>
                        </div>
                        <Link to={getRoute(item)}>
                            <button className="blogs-carousel-explore-btn">Explore</button>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="blogs-carousel-controls">
                <button onClick={scrollLeft} disabled={!canScrollLeft}><IconArrowNarrowLeft /></button>
                <button onClick={scrollRight} disabled={!canScrollRight}><IconArrowNarrowRight /></button>
            </div>
        </div>
    );
};

export default BlogsCarousel;
