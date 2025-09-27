import React, { useState, useEffect } from "react";
import Navbar from "../components/navbar"; 
import "./discoverBlogPage.css";

const API_BASE_URL =
    process.env.NODE_ENV === "development"
        ? "http://localhost:5001/api"
        : "https://ithikosh-production.up.railway.app/api";

export default function DiscoverBlogPage() {
    const [contents, setContents] = useState([]);
    const [selectedContentType, setSelectedContentType] = useState("temples");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState({});

    const templeFilters = {
        era: ["Ancient", "Medieval", "Modern", "Gupta Period", "Chola Period", "Mughal Era"],
        architectureStyle: ["Dravidian", "Nagara", "Vesara", "Indo-Islamic", "Hoysala", "Chalukya"],
        festivals: ["Diwali", "Navaratri", "Shivaratri", "Kumbh Mela", "Pongal", "Durga Puja"],
    };

    const museumFilters = {
        description: ["Art Museum", "History Museum", "Science Museum", "Cultural Museum", "Archaeological"],
        significance: ["National Heritage", "Regional Culture", "Educational Value", "Research Center"],
    };

    const monumentFilters = {
        description: ["Fort", "Palace", "Tomb", "Gateway", "Tower", "Archaeological Site"],
        era: ["Ancient", "Medieval", "Mughal", "British Colonial", "Regional Kingdoms"],
        architecture: ["Indo-Islamic", "Rajput", "Mughal", "Colonial", "Regional Styles"],
    };

    const getCurrentFilters = () => {
        switch (selectedContentType) {
            case "temples": return templeFilters;
            case "museums": return museumFilters;
            case "monuments": return monumentFilters;
            default: return templeFilters;
        }
    };

    const handleFilterChange = (category, value, checked) => {
        setSelectedFilters(prev => ({
            ...prev,
            [category]: checked
                ? [...(prev[category] || []), value]
                : (prev[category] || []).filter(v => v !== value),
        }));
    };

    const clearAllFilters = () => {
        setSelectedFilters({});
        setSearchQuery("");
    };

    useEffect(() => {
        const fetchContents = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/blogs`);
                if (!res.ok) throw new Error("Failed to fetch blogs");
                const data = await res.json();
                setContents(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchContents();
    }, []);

    const filterContents = () => {
        return contents
            .filter(item => item.title?.toLowerCase().includes(searchQuery.toLowerCase()))
            .filter(item => {
                const filters = Object.values(selectedFilters).flat();
                return filters.length === 0 || filters.some(f => item.tags?.includes(f));
            });
    };

    const typeColor = (type) => {
        switch (type) {
            case "temple": return "#F5A623";
            case "museum": return "#4A90E2";
            case "monument": return "#7B61FF";
            default: return "#999";
        }
    };

    return (
        <>
            <Navbar />
            <div className="discover-blog-page">
                <header className="db-header">
                    <h1>Discover Heritage Blogs</h1>
                    <p>Explore India's temples, museums, and monuments. A journey through culture and history.</p>
                </header>

                <div className="db-main">
                    {/* Sidebar */}
                    <aside className="db-sidebar">
                        {/* Search */}
                        <div className="db-card">
                            <h3>Search</h3>
                            <input
                                type="text"
                                placeholder="Search heritage sites..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Content Type */}
                        <div className="db-card">
                            <h3>Content Type</h3>
                            <select
                                value={selectedContentType}
                                onChange={e => setSelectedContentType(e.target.value)}
                            >
                                <option value="temples">Temples</option>
                                <option value="museums">Museums</option>
                                <option value="monuments">Monuments</option>
                            </select>
                        </div>

                        {/* Filters */}
                        {Object.entries(getCurrentFilters()).map(([category, options]) => (
                            <div className="db-card" key={category}>
                                <h3>{category}</h3>
                                {options.map(opt => (
                                    <label key={opt} className="db-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={selectedFilters[category]?.includes(opt) || false}
                                            onChange={e => handleFilterChange(category, opt, e.target.checked)}
                                        />
                                        {opt}
                                    </label>
                                ))}
                            </div>
                        ))}

                        {/* Clear Filters */}
                        <button className="db-clear-btn" onClick={clearAllFilters}>
                            Clear All Filters
                        </button>
                    </aside>

                    {/* Content Cards */}
                    <div className="db-content">
                        {filterContents().length > 0 ? (
                            filterContents().map(item => (
                                <div key={item._id} className="content-card">
                                    <div
                                        className="content-image"
                                        style={{ backgroundImage: `url(${item.heroImage || "/placeholder.svg"})` }}
                                    />
                                    <div className="content-body">
                                        <div className="content-tags">
                                            <span
                                                className="badge"
                                                style={{ backgroundColor: typeColor(item.type || "default") }}
                                            >
                                                {(item.type || "unknown").toUpperCase()}
                                            </span>
                                            <span className="badge-outline">{item.category}</span>
                                        </div>
                                        <h3 className="content-title">{item.title}</h3>
                                        <p className="content-excerpt">{item.excerpt}</p>
                                        <div className="content-meta">
                                            <span>{item.date}</span>
                                            <span>{item.readTime || "5 min"}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="no-content">No blogs found.</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
