"use client";

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./discoverCategories.css";

const API_BASE_URL =
    process.env.NODE_ENV === "development"
        ? "http://localhost:5001/api"
        : "https://ithikosh-production.up.railway.app/api";

export default function DiscoverCategoriesPage() {
    const [heritageCounts, setHeritageCounts] = useState({
        temple: 0,
        monument: 0,
        museum: 0,
        fort: 0,
    });

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const categories = ["temple", "monument", "museum", "fort"];
                const counts = {};

                await Promise.all(
                    categories.map(async (category) => {
                        const res = await fetch(`${API_BASE_URL}/monuments/category/${category}`);
                        if (!res.ok) {
                            console.error(`Failed to fetch ${category}`);
                            counts[category] = 0;
                            return;
                        }
                        const data = await res.json();
                        counts[category] = data.length || 0;
                    })
                );

                setHeritageCounts(counts);
            } catch (err) {
                console.error(err);
            }
        };

        fetchCounts();
    }, []);

    const categories = [
        {
            type: "fort",
            title: "Historic Forts",
            description: "Explore magnificent fortresses that stood as guardians of our land",
            image: "https://images.pexels.com/photos/32155068/pexels-photo-32155068.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            color: "rgba(249,115,22,0.7), rgba(220,38,38,0.7)",
        },
        {
            type: "temple",
            title: "Sacred Temples",
            description: "Discover divine architecture and spiritual heritage",
            image: "https://images.pexels.com/photos/28831523/pexels-photo-28831523.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            color: "rgba(245,158,11,0.7), rgba(234,88,12,0.7)",
        },
        {
            type: "monument",
            title: "Timeless Monuments",
            description: "Witness the grandeur of architectural marvels",
            image: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            color: "rgba(75,85,99,0.7), rgba(31,41,55,0.7)",
        },
        {
            type: "museum",
            title: "Cultural Museums",
            description: "Journey through curated collections of our rich past",
            image: "https://images.pexels.com/photos/33149969/pexels-photo-33149969.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            color: "rgba(180,83,9,0.7), rgba(245,158,11,0.7)",
        },
    ];

    // Returns the route for the given heritage category
    const getCategoryRoute = (category) => {
        switch (category) {
            case "temple": return `/heritage/temples`;
            case "monument": return `/heritage/monuments`;
            case "museum": return `/heritage/museums`;
            case "fort": return `/heritage/forts`;
            default: return "/";
        }
    };


    return (
        <div className="discover-categories-page">
            <header className="dc-header">
                <h1>Discover India’s Heritage</h1>
                <p>Explore temples, forts, monuments, and museums from all across India</p>
            </header>

            <div className="dc-grid">
                {categories.map((cat) => (
                    <div key={cat.type} className="dc-card">
                        <div
                            className="dc-card-image"
                            style={{
                                backgroundImage: `linear-gradient(to top, ${cat.color}), url(${cat.image})`,
                            }}
                        />
                        <div className="dc-card-body">
                            <h3>{cat.title}</h3>
                            <p>{cat.description}</p>
                            <span className="dc-count">{heritageCounts[cat.type] || 0} Sites</span>
                            {/* Category-wise routing */}
                            <Link to={getCategoryRoute(cat.type)}>
                                <button className="discover-btn">Discover More</button>
                            </Link>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
