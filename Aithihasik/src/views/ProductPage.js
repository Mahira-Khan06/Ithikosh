// src/pages/ProductPage.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../components/AtmanirbharMPS";
import { FaShoppingCart, FaRegHeart, FaHeart, FaStar, FaArrowLeft } from "react-icons/fa";
import "./productPage.css";

// Extra product details stored locally
const productsExtraData = [
    {
        id: 1,
        images: [
            "https://images.pexels.com/photos/8903621/pexels-photo-8903621.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            "https://i.postimg.cc/7PtZZ2cY/temp-Image4-ICt8t.avif?auto=compress&cs=tinysrgb&h=750&w=1260",
            "https://i.postimg.cc/VNXJSkMQ/temp-Image-Omjp-R7.avif?auto=compress&cs=tinysrgb&h=750&w=1260"
        ],
        specifications: {
            "Material": "Ceramic",
            "Origin": "Rajasthan, India",
            "Pieces": "6 cups & saucers",
            "Care": "Hand wash recommended"
        },
        features: [
            "Microwave safe",
            "Lead-free paints",
            "Vibrant floral patterns",
            "Perfect for gifting"
        ],
        story: "Crafted by skilled artisans from Rajasthan, each tea set reflects centuries of pottery traditions.",
        reviews: [
            { id: 1, name: "Priya Sharma", rating: 5, date: "2 weeks ago", review: "Absolutely stunning quality!", verified: true },
            { id: 2, name: "James Wilson", rating: 5, date: "1 month ago", review: "Bought as gift, quality exceeded expectations.", verified: true },
            { id: 3, name: "Anjali Patel", rating: 4, date: "2 months ago", review: "Beautiful product, careful packaging.", verified: false }
        ]
    },
    {
        id: 2,
        images: [
            "https://images.unsplash.com/photo-34009366/pexels-photo-34009366.jpeg?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-34009367/pexels-photo-34009367.jpeg?w=600&h=600&fit=crop"
        ],
        specifications: {
            "Material": "Wood & Paint",
            "Origin": "Assam, India",
            "Dimensions": "30cm x 15cm",
            "Care": "Dust with soft cloth"
        },
        features: [
            "Handcrafted",
            "Vibrant colors",
            "Cultural decor",
            "Collector's item"
        ],
        story: "These masks are crafted by tribal artisans of Assam, preserving their cultural heritage.",
        reviews: [
            { id: 1, name: "Rahul Singh", rating: 5, date: "3 weeks ago", review: "Amazing craftsmanship!", verified: true },
            { id: 2, name: "Anita Desai", rating: 4, date: "1 month ago", review: "Colors are very vibrant, perfect for my living room.", verified: true },
            { id: 3, name: "Vikram Patil", rating: 4, date: "2 months ago", review: "Good quality, fast shipping.", verified: false }
        ]
    },
    {
        id: 3,
        images: [
            "https://images.pexels.com/photos/30348949/pexels-photo-30348949.jpeg?w=600&h=600&fit=crop",
            "https://images.pexels.com/photos/30348950/pexels-photo-30348950.jpeg?w=600&h=600&fit=crop"
        ],
        specifications: {
            "Material": "Wood",
            "Origin": "Karnataka, India",
            "Dimensions": "15cm x 10cm",
            "Pieces": "5 nested dolls"
        },
        features: [
            "Non-toxic paints",
            "Hand-polished",
            "Collector's edition",
            "Durable wood"
        ],
        story: "Handcrafted by Channapatna artisans using traditional lac-turning techniques.",
        reviews: [
            { id: 1, name: "Sneha Rao", rating: 5, date: "1 week ago", review: "Beautiful wooden dolls!", verified: true },
            { id: 2, name: "Aditya Kumar", rating: 4, date: "1 month ago", review: "Great for my collection.", verified: true },
            { id: 3, name: "Meera Singh", rating: 4, date: "2 months ago", review: "Well crafted and colorful.", verified: false }
        ]
    },
    {
        id: 4,
        images: [
            "https://images.pexels.com/photos/28856506/pexels-photo-28856506.jpeg?w=600&h=600&fit=crop",
            "https://images.pexels.com/photos/28856507/pexels-photo-28856507.jpeg?w=600&h=600&fit=crop"
        ],
        specifications: {
            "Material": "Beads & Thread",
            "Origin": "Goa, India",
            "Length": "50cm",
            "Closure": "Hook"
        },
        features: [
            "Lightweight",
            "Vibrant colors",
            "Handmade",
            "Adjustable length"
        ],
        story: "Each necklace is handcrafted by Goan artisans, showcasing coastal design traditions.",
        reviews: [
            { id: 1, name: "Nisha Patel", rating: 5, date: "3 days ago", review: "Lovely vibrant necklace!", verified: true },
            { id: 2, name: "Rajesh Verma", rating: 4, date: "2 weeks ago", review: "Perfect for gifting.", verified: true },
            { id: 3, name: "Tanya Sharma", rating: 4, date: "1 month ago", review: "Beautiful colors.", verified: false }
        ]
    },
    {
        id: 5,
        images: [
            "https://images.pexels.com/photos/29320033/pexels-photo-29320033.jpeg?w=600&h=600&fit=crop",
            "https://images.pexels.com/photos/29320034/pexels-photo-29320034.jpeg?w=600&h=600&fit=crop"
        ],
        specifications: {
            "Material": "Cotton & Wool",
            "Origin": "Rajasthan, India",
            "Dimensions": "200cm x 150cm",
            "Care": "Vacuum clean, avoid direct sunlight"
        },
        features: [
            "Durable",
            "Handcrafted patterns",
            "Eco-friendly dyes",
            "Cultural motifs"
        ],
        story: "These handwoven rugs showcase Rajasthan's rich weaving traditions.",
        reviews: [
            { id: 1, name: "Manish Kapoor", rating: 5, date: "1 week ago", review: "Rug is amazing quality!", verified: true },
            { id: 2, name: "Sana Ali", rating: 4, date: "3 weeks ago", review: "Colors are vibrant and patterns lovely.", verified: true },
            { id: 3, name: "Rohit Singh", rating: 4, date: "2 months ago", review: "Well crafted rug.", verified: false }
        ]
    },
    {
        id: 6,
        images: [
            "https://images.pexels.com/photos/28943594/pexels-photo-28943594.jpeg?w=600&h=600&fit=crop",
            "https://images.pexels.com/photos/28943595/pexels-photo-28943595.jpeg?w=600&h=600&fit=crop"
        ],
        specifications: {
            "Material": "Silk",
            "Origin": "Varanasi, India",
            "Length": "6 meters",
            "Care": "Dry clean only"
        },
        features: [
            "Wedding & festive wear",
            "Intricate zari work",
            "Rich traditional motifs",
            "Handwoven"
        ],
        story: "Each saree is a masterpiece crafted by Banarasi weavers using traditional techniques.",
        reviews: [
            { id: 1, name: "Anita Kapoor", rating: 5, date: "1 week ago", review: "Beautiful silk saree!", verified: true },
            { id: 2, name: "Rakesh Mehta", rating: 4, date: "2 weeks ago", review: "Excellent quality.", verified: true },
            { id: 3, name: "Priya Singh", rating: 4, date: "1 month ago", review: "Stunning zari work.", verified: false }
        ]
    }
];

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.id === parseInt(id));
    const extra = productsExtraData.find(p => p.id === parseInt(id));

    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [cartAdded, setCartAdded] = useState(false);
    const [selectedImage, setSelectedImage] = useState(extra?.images[0] || product?.image || "https://via.placeholder.com/600");

    if (!product) return <p className="pp-not-found">Product not found</p>;

    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    return (
        <div className="pp-page">
            <button className="pp-back-btn" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back
            </button>

            <div className="pp-wrapper">
                {/* IMAGE SECTION */}
                <div className="pp-image-section">
                    <img src={selectedImage} alt={product.name} className="pp-main-image" />
                    {!product.inStock && <div className="pp-out-of-stock">Out of Stock</div>}

                    {extra?.images && (
                        <div className="pp-thumbnails">
                            {extra.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`Thumbnail ${idx}`}
                                    className={`pp-thumb ${img === selectedImage ? "pp-thumb-selected" : ""}`}
                                    onClick={() => setSelectedImage(img)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* DETAILS SECTION */}
                <div className="pp-details-section">
                    <h1 className="pp-title">{product.name}</h1>
                    <p className="pp-artist">by {product.artist}</p>
                    <p className="pp-category-region">{product.category} | {product.region}</p>

                    <div className="pp-rating">
                        <FaStar className="pp-star" /> {product.rating} ({product.reviews?.length || 0} reviews)
                    </div>

                    <div className="pp-price">
                        <span className="pp-current-price">₹{product.price}</span>
                        {product.originalPrice && (
                            <>
                                <span className="pp-original-price">₹{product.originalPrice}</span>
                                <span className="pp-discount">{discount}% OFF</span>
                            </>
                        )}
                    </div>

                    <p className="pp-description">{product.description}</p>

                    {/* QUANTITY + ACTIONS */}
                    <div className="pp-actions">
                        <div className="pp-quantity-control">
                            <button className="pp-qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                            <span className="pp-qty-value">{quantity}</span>
                            <button className="pp-qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>

                        <div className="pp-action-buttons">
                            <button className={`pp-cart-btn ${cartAdded ? "pp-in-cart" : ""}`} onClick={() => setCartAdded(!cartAdded)}>
                                <FaShoppingCart /> {cartAdded ? "In Cart" : "Add to Cart"}
                            </button>
                            <button className="pp-wishlist-btn" onClick={() => setIsWishlisted(!isWishlisted)}>
                                {isWishlisted ? <FaHeart className="pp-wishlist-active" /> : <FaRegHeart />}
                            </button>
                        </div>
                    </div>

                    {/* FEATURES */}
                    {extra?.features && (
                        <div className="pp-features">
                            <h3>Features:</h3>
                            <ul>
                                {extra.features.map((f, idx) => <li key={idx}>{f}</li>)}
                            </ul>
                        </div>
                    )}

                    {/* SPECIFICATIONS */}
                    {extra?.specifications && (
                        <div className="pp-specifications">
                            <h3>Specifications:</h3>
                            <table>
                                <tbody>
                                    {Object.entries(extra.specifications).map(([key, value], idx) => (
                                        <tr key={idx}>
                                            <td>{key}</td>
                                            <td>{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* STORY */}
                    {extra?.story && (
                        <div className="pp-story">
                            <h3>Story:</h3>
                            <p>{extra.story}</p>
                        </div>
                    )}

                    {/* REVIEWS */}
                    {extra?.reviews && (
                        <div className="pp-reviews">
                            <h3>Customer Reviews:</h3>
                            {extra.reviews.map(r => (
                                <div key={r.id} className="pp-review">
                                    <p className="pp-review-header">
                                        <strong>{r.name}</strong> - {r.rating} <FaStar className="pp-star" /> - {r.date} {r.verified && "(Verified)"}
                                    </p>
                                    <p className="pp-review-text">{r.review}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
