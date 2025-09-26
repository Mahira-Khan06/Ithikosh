import React, { useState } from "react";
import { FaShoppingCart, FaRegHeart, FaHeart, FaEye, FaStar } from "react-icons/fa";
import { FaUsers, FaAward, FaGlobe } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./AtmanirbharMPS.css";

const categories = [
    {
        id: "handicrafts",
        name: "Handicrafts",
        description: "Traditional artworks and handcrafted masterpieces from skilled artisans across India",
        image: "https://timesofindia.indiatimes.com/thumb/msid-114818921,width-400,height-300,quality-80,overlay-timesofindia/photo.jpg",
        productCount: 1250,
        artisanCount: 340,
        featured: true,
    },
    {
        id: "textiles",
        name: "Textiles & Fabrics",
        description: "Premium handwoven fabrics, sarees, and traditional clothing from master weavers",
        image: "https://images.pexels.com/photos/2933636/pexels-photo-2933636.jpeg?auto=compress&cs=tinysrgb&w=600",
        productCount: 980,
        artisanCount: 280,
        featured: true,
    },
    {
        id: "pottery",
        name: "Pottery & Ceramics",
        description: "Authentic pottery and ceramic art from renowned pottery clusters of India",
        image: "https://timesofindia.indiatimes.com/thumb/msid-106594599,width-640,height-427,quality-80,overlay-timesofindia/photo.jpg",
        productCount: 650,
        artisanCount: 180,
        featured: false,
    },
    {
        id: "jewellery",
        name: "Traditional Jewellery",
        description: "Exquisite handmade jewellery with intricate designs reflecting India's cultural richness",
        image: "https://images.pexels.com/photos/15291674/pexels-photo-15291674.jpeg?auto=compress&cs=tinysrgb&w=600",
        productCount: 720,
        artisanCount: 210,
        featured: false,
    },
    {
        id: "metal",
        name: "Metal Crafts",
        description: "Authentic brass, copper, and bronze crafts created by traditional artisans",
        image: "https://images.pexels.com/photos/33565466/pexels-photo-33565466.jpeg?auto=compress&cs=tinysrgb&w=600",
        productCount: 540,
        artisanCount: 160,
        featured: false,
    },
    {
        id: "wood",
        name: "Wood Crafts",
        description: "Hand-carved wooden items showcasing timeless artistry and craftsmanship",
        image: "https://images.pexels.com/photos/26792923/pexels-photo-26792923.jpeg?auto=compress&cs=tinysrgb&w=600",
        productCount: 800,
        artisanCount: 220,
        featured: false,
    },
];

const products = [
    {
        id: 1,
        name: "Blue & White Floral Ceramic Tea Set",
        category: "Pottery & Ceramics",
        region: "Rajasthan",
        price: 2500,
        originalPrice: 3200,
        rating: 4.9,
        reviews: 108,
        image: "https://images.pexels.com/photos/1470008/pexels-photo-1470008.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Ritu Sharma",
        description: "Hand-painted blue and white ceramic tea set, featuring intricate floral designs, perfect for your afternoon tea or gifting.",
        inStock: true,
        featured: true
    }
    ,
    {
        id: 2,
        name: "Traditional Handcrafted Tribal Masks",
        category: "Folk Art & Decor",
        region: "Assam",
        price: 1800,
        originalPrice: 2200,
        rating: 4.7,
        reviews: 85,
        image: "https://images.pexels.com/photos/34009366/pexels-photo-34009366.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Babulal Hazarika",
        description: "Handcrafted tribal masks from Assam, showcasing intricate designs and vibrant colors, perfect for home decor or cultural exhibitions.",
        inStock: true,
        featured: true
    }
    ,
    {
        id: 3,
        name: "Channapatna Wooden Nesting Dolls",
        category: "Traditional Toys",
        region: "Karnataka",
        price: 1200,
        originalPrice: 1500,
        rating: 4.8,
        reviews: 75,
        image: "https://images.pexels.com/photos/30348949/pexels-photo-30348949.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Channapatna Craftsmen",
        description: "Handcrafted wooden nesting dolls from Channapatna, known for their vibrant colors and traditional designs, perfect for collectors and decor enthusiasts.",
        inStock: true,
        featured: true
    }

    ,
    {
        id: 4,
        name: "Vibrant Handmade Beaded Necklaces",
        category: "Jewelry",
        region: "Goa",
        price: 800,
        originalPrice: 1000,
        rating: 4.6,
        reviews: 120,
        image: "https://images.pexels.com/photos/28856506/pexels-photo-28856506.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Anjali Fernandes",
        description: "Handcrafted beaded necklaces featuring vibrant colors and intricate designs, perfect for adding a pop of color to any outfit.",
        inStock: true,
        featured: true
    }
    ,
    {
        id: 5,
        name: "Traditional Colorful Handwoven Rugs",
        category: "Home Decor",
        region: "Rajasthan",
        price: 3500,
        originalPrice: 4500,
        rating: 4.8,
        reviews: 200,
        image: "https://images.pexels.com/photos/29320033/pexels-photo-29320033.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Rajasthan Weavers Collective",
        description: "Handwoven traditional rugs from Rajasthan, showcasing intricate patterns and vibrant colors, perfect for adding a touch of heritage to your home.",
        inStock: true,
        featured: true
    }
    ,
    {
        id: 6,
        name: "Traditional Banarasi Silk Saree",
        category: "Apparel",
        region: "Varanasi, Uttar Pradesh",
        price: 12000,
        originalPrice: 15000,
        rating: 4.8,
        reviews: 250,
        image: "https://images.pexels.com/photos/28943594/pexels-photo-28943594.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        artist: "Banarasi Weavers Collective",
        description: "Authentic Banarasi silk saree featuring intricate zari work and traditional motifs, perfect for weddings and festive occasions.",
        inStock: true,
        featured: true
    }

];

const AtmanirbharMarketplaceSection = () => {
    const [viewMode, setViewMode] = useState("categories");
    const [search, setSearch] = useState("");
    const [filterCategory, setFilterCategory] = useState("");
    const [filterRegion, setFilterRegion] = useState("");
    const [filterPrice, setFilterPrice] = useState("");
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const navigate = useNavigate();

    const filteredProducts = products.filter(product => (
        (!filterCategory || product.category === filterCategory) &&
        (!filterRegion || product.region === filterRegion) &&
        (!filterPrice || product.price <= parseInt(filterPrice)) &&
        (!search || product.name.toLowerCase().includes(search.toLowerCase()))
    ));

    const toggleCart = id => {
        setCart(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const toggleWishlist = id => {
        setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    return (
        <div className="marketplace-section">
            <div className="header">
                <span className="badge">Atmanirbhar Bharat Marketplace</span>
                <h1>MARKETPLACE</h1>
                <p>Empowering local artisans and celebrating India's rich cultural heritage through authentic handmade products</p>
            </div>

            {/* Banner Section */}
            <div className="banner">
                <div className="banner-overlay" />
                <div className="banner-content">
                    <h2>Self-Reliant India Marketplace</h2>
                    <p>Empowering local artisans, promoting indigenous crafts, and celebrating the rich cultural heritage of India through authentic handmade products.</p>
                    <div className="banner-stats">
                        <div className="stat">
                            <div className="icon"><FaUsers /></div>
                            <div className="number">10K+</div>
                            <div className="label">Artisans</div>
                        </div>
                        <div className="stat">
                            <div className="icon"><FaHeart /></div>
                            <div className="number">50K+</div>
                            <div className="label">Happy Customers</div>
                        </div>
                        <div className="stat">
                            <div className="icon"><FaAward /></div>
                            <div className="number">500+</div>
                            <div className="label">Authentic Products</div>
                        </div>
                        <div className="stat">
                            <div className="icon"><FaGlobe /></div>
                            <div className="number">28</div>
                            <div className="label">States Covered</div>
                        </div>
                    </div>
                    <div className="banner-buttons">
                        <button className="btn-primary">Support Local Artisans</button>
                        <button className="btn-outline">Learn About Initiative</button>
                    </div>
                </div>
            </div>

            <div className="toggle-buttons">
                <button onClick={() => setViewMode("categories")} className={viewMode === "categories" ? "active" : ""}>Browse Categories</button>
                <button onClick={() => setViewMode("products")} className={viewMode === "products" ? "active" : ""}>View Products</button>
            </div>

            {viewMode === "categories" && (
                <div className="categories">
                    {categories.map(cat => (
                        <div key={cat.id} className={`category-card ${cat.featured ? "featured" : ""}`}>
                            {cat.featured && <div className="featured-badge">★ Featured</div>}
                            <div className="category-image"><img src={cat.image} alt={cat.name} /></div>
                            <div className="category-content">
                                <h3>{cat.name}</h3>
                                <p>{cat.description}</p>
                                <div className="category-stats">
                                    <span>Products: {cat.productCount}</span>
                                    <span>Artisans: {cat.artisanCount}</span>
                                </div>
                                <button className="btn-explore">Explore Collection →</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {viewMode === "products" && (
                <div className="all-products">
                    <div className="filters">
                        <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
                        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
                            <option value="">All Categories</option>
                            {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                        </select>
                        <select value={filterRegion} onChange={e => setFilterRegion(e.target.value)}>
                            <option value="">All Regions</option>
                            <option value="Rajasthan">Rajasthan</option>
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Gujarat">Gujarat</option>
                            <option value="Kashmir">Kashmir</option>
                            <option value="Bihar">Bihar</option>
                            <option value="Odisha">Odisha</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                        </select>
                        <select value={filterPrice} onChange={e => setFilterPrice(e.target.value)}>
                            <option value="">All Prices</option>
                            <option value="2000">Under ₹2000</option>
                            <option value="5000">Under ₹5000</option>
                            <option value="10000">Under ₹10000</option>
                            <option value="20000">Under ₹20000</option>
                            <option value="30000">Under ₹30000</option>
                        </select>
                    </div>

                    <div className="product-grid">
                        {filteredProducts.map(prod => (
                            <div key={prod.id} className="product-card">
                                {prod.featured && <div className="featured-badge">★ Featured</div>}
                                <img src={prod.image} alt={prod.name} />
                                {!prod.inStock && <div className="out-stock">Out of Stock</div>}
                                <h4>{prod.name}</h4>
                                <p className="artist">by {prod.artist}</p>
                                <p className="category">{prod.category}</p>
                                <p className="region">{prod.region}</p>
                                <div className="price">
                                    <span>₹{prod.price}</span>
                                    <span className="original-price">₹{prod.originalPrice}</span>
                                </div>
                                <div className="rating">
                                    <FaStar className="star" /> {prod.rating} ({prod.reviews})
                                </div>
                                <p className="description">{prod.description}</p>
                                <div className="product-actions">
                                    <button onClick={() => toggleCart(prod.id)} className={cart.includes(prod.id) ? "in-cart" : ""}>
                                        <FaShoppingCart /> {cart.includes(prod.id) ? "In Cart" : "Add to Cart"}
                                    </button>
                                    <button onClick={() => toggleWishlist(prod.id)}>
                                        {wishlist.includes(prod.id) ? <FaHeart className="wishlist-active" /> : <FaRegHeart />}
                                    </button>
                                    <button onClick={() => navigate(`/product/${prod.id}`)}>
                                        <FaEye />
                                    </button>

                                </div>
                            </div>
                        ))}
                        {filteredProducts.length === 0 && <p>No products found.</p>}
                    </div>
                </div>
            )}

            {cart.length > 0 && (
                <div className="cart-summary">
                    <p>{cart.length} items in cart</p>
                    <button>View Cart</button>
                </div>
            )}
        </div>
    );
};

export default AtmanirbharMarketplaceSection;
export { products };
