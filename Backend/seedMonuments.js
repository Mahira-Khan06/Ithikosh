// backend/seedMonuments.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Monument from "./models/monuments.js";

dotenv.config();

const monuments = [

    // ===== Lodhi Garden (Monument/Park) =====
    {
        siteId: "lodhi-garden",
        name: "Lodhi Garden",
        category: "monument",
        description: "Lodhi Garden in Delhi is a city park housing tombs of Sayyid and Lodi rulers.",
        era: "15th century",
        builtBy: "Sayyid & Lodi rulers",
        architectureStyle: "Indo-Islamic",
        location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.5933, lng: 77.2197 } },
        imageUrl: "https://images.pexels.com/photos/19883673/pexels-photo-19883673.jpeg?auto=compress&cs=tinysrgb&w=1600",
        model3DUrl: "/3d/lodhi-garden.glb",
        filters: {
            historicalSignificance: "15th-century tombs with Indo-Islamic architecture; popular for leisure and photography.",
            specialFacts: ["Urban park with rich flora and fauna", "Iconic for morning walks"]
        },
        spots: [
            { name: "Sikandar Lodi Tomb", lat: 28.5929, lng: 77.2193 },
            { name: "Shisha Gumbad", lat: 28.5931, lng: 77.2201 }
        ]
    },
    {
        "siteId": "sun-temple-madkhera",
        "name": "Sun Temple, Madkhera",
        "category": "temple",
        "description": "The Sun Temple at Madkhera, Madhya Pradesh, built during the 9th–10th century CE by the Pratihara dynasty, is an underappreciated example of Nagara-style architecture. Dedicated to Lord Surya, the temple features intricate carvings and sculptures depicting deities, celestial motifs, and mythological scenes. The sanctum is aligned in such a way that during equinoxes, the first rays of the sun illuminate the deity's idol, demonstrating the builders’ advanced knowledge of astronomy and geometry. Despite its architectural brilliance, the temple remains relatively unknown, offering a rare glimpse into early medieval Central Indian temple craftsmanship.",
        "era": "9th–10th century CE",
        "builtBy": "Pratihara dynasty",
        "architectureStyle": "Nagara",
        "dynasty": "Pratihara",
        "location": {
            "state": "Madhya Pradesh",
            "city": "Madkhera",
            "coordinates": {
                "lat": 24.2675,
                "lng": 78.2633
            }
        },
        "imageUrl": "https://i.postimg.cc/SKTKyQhy/temp-Image-Nu0-JUY.avif?auto=compress&cs=tinysrgb&w=1600",
        "model3DUrl": "/3d/sun-temple-madkhera.glb",
        "filters": {
            "era": "9th–10th century CE",
            "builtBy": "Pratihara dynasty",
            "architectureStyle": "Nagara",
            "descriptionDetail": "The temple's sanctum aligns with the sun during equinoxes, showcasing advanced astronomical knowledge.",
            "festivals": [
                "Chhath Puja – a festival dedicated to the Sun God, celebrated with ritual offerings and prayers by devotees."
            ],
            "rituals": [
                "Daily worship (puja) of Lord Surya by priests",
                "Offering of water and flowers to the deity",
                "Special equinox rituals where sunlight illuminates the idol"
            ],
            "timings": { "open": "06:00 AM", "close": "06:00 PM" },
            "culturalSignificance": "A rare example of early medieval Central Indian Sun temple architecture, reflecting devotion, astronomy, and craftsmanship.",
            "historicalSignificance": "Built by the Pratihara dynasty, the temple represents the ingenuity and religious dedication of 9th–10th century Central India.",
            "specialFacts": [
                "Sanctum aligned with the sun during equinoxes",
                "Intricate carvings of deities, celestial motifs, and mythological stories",
                "Constructed in Nagara-style architecture",
                "Remains largely unknown and underappreciated, attracting few tourists",
                "Reflects advanced knowledge of astronomy and geometry for its time"
            ]
        },
        "spots": [
            {
                "name": "Main Sanctum",
                "lat": 24.2676,
                "lng": 78.2634,
                "description": {
                    "en": "The central shrine dedicated to Lord Surya, illuminated by the sun during equinoxes.",
                    "hi": "मुख्य मंदिर सूर्य देव को समर्पित है, विषुव के समय सूर्य की किरणें मूर्ति को प्रकाशित करती हैं।"
                }
            },
            {
                "name": "Mandapa Hall",
                "lat": 24.2674,
                "lng": 78.2632,
                "description": {
                    "en": "The pillared hall featuring carvings of celestial beings and mythological scenes.",
                    "hi": "स्तंभित मंडप जिसमें आकाशीय प्राणी और पौराणिक कथाओं की नक्काशी है।"
                }
            },
            {
                "name": "Outer Courtyard",
                "lat": 24.2675,
                "lng": 78.2635,
                "description": {
                    "en": "The outer courtyard where devotees gather and perform rituals, especially during festivals.",
                    "hi": "बाहरी प्रांगण जहाँ भक्त इकट्ठा होते हैं और त्योहारों के दौरान अनुष्ठान करते हैं।"
                }
            }
        ]
    }
,

    // ===== Humayun's Tomb (Monument) =====
    {
        siteId: "humayuns-tomb",
        name: "Humayun's Tomb",
        category: "monument",
        description:
            "Humayun's Tomb, located in the heart of Delhi, India, is widely recognized as the first garden-tomb in the Indian subcontinent and a pioneering example of Mughal architecture. Constructed in 1565 by Empress Bega Begum, the widow of Emperor Humayun, the tomb reflects a perfect blend of Persian, Timurid, and Indian architectural styles. The tomb’s striking red sandstone structure is adorned with intricate white marble inlays, arched facades, and a magnificent central dome that rises elegantly above the lush Charbagh gardens. The complex was designed to convey both imperial power and spiritual serenity, with a meticulously planned symmetry that creates a harmonious visual experience. Humayun’s Tomb set a precedent for later Mughal monuments, including the iconic Taj Mahal, and symbolizes the synthesis of cultural influences brought to India during the Mughal era. Surrounded by expansive gardens divided into four quadrants, it offers visitors a tranquil space to appreciate history, artistry, and nature. The tomb is also a UNESCO World Heritage Site, emphasizing its global historical and architectural importance. Today, it remains a major tourist attraction and a beloved symbol of Delhi’s rich cultural heritage.",
        era: "16th century",
        builtBy: "Mughal Dynasty",
        architectureStyle:
            "Humayun's Tomb exemplifies classical Mughal architecture, incorporating Persian garden layouts and Timurid design principles. The structure features a central double-domed mausoleum built of red sandstone with intricate white marble decorations, arched corridors, and ornamental lattices. The Charbagh garden, divided into four symmetrical parts by raised pathways and water channels, represents paradise in Islamic tradition. The tomb complex is one of the earliest examples of geometric planning in Indian architecture, with precise proportionality and axial alignment. Decorative motifs, such as carved floral patterns and calligraphic inscriptions, reflect a synthesis of Persian artistry and local craftsmanship. This innovative style laid the foundation for subsequent Mughal architecture, inspiring later monuments like the Taj Mahal and Safdarjung’s Tomb. Every aspect of the tomb, from its grand entrance to the smallest architectural details, demonstrates a careful balance between monumental scale, aesthetic harmony, and spiritual symbolism. The design illustrates the Mughal emphasis on symmetry, grandeur, and the integration of built form with surrounding gardens and landscape.",
        location: {
            state: "Delhi",
            city: "Delhi",
            address: "Mathura Road, Nizamuddin, Delhi",
            coordinates: { lat: 28.5933, lng: 77.2507 },
        },
        imageUrl:
            "https://images.pexels.com/photos/4133970/pexels-photo-4133970.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/humayun-tomb.glb",
        filters: {
            historicalSignificance:
                "Humayun's Tomb holds immense historical significance as it marks the beginning of grand Mughal architectural projects in India. Built by Empress Bega Begum in memory of her husband, Emperor Humayun, the tomb not only commemorates the ruler but also serves as a representation of the political power and cultural sophistication of the Mughal dynasty during the 16th century. The construction involved skilled artisans from Persia and India, making it a collaborative work of diverse craftsmanship. Its architectural style became a prototype for later Mughal monuments, most notably the Taj Mahal, influencing elements like the large central dome, symmetrical layout, and ornamental gardens. Beyond architecture, the tomb complex is historically relevant as a mausoleum for several members of the Mughal royal family, preserving their legacy within its red sandstone walls. The site’s designation as a UNESCO World Heritage Site underscores its global historical importance, making it a vital educational resource for understanding Mughal art, culture, and governance.",
            culturalSignificance:
                "Humayun's Tomb is not only an architectural marvel but also a cultural symbol representing the synthesis of Persian and Indian influences during the Mughal era. The tomb embodies the Mughal approach to commemorative architecture, where gardens, water features, and mausoleums converge to create a space of spiritual reflection and aesthetic delight. Its Charbagh gardens are modeled on Persian paradisiacal gardens, reflecting the Mughal fascination with symmetry, order, and nature. The tomb has served as a site for cultural gatherings, academic studies, and heritage walks, providing a tangible connection to Delhi’s Mughal past. As a UNESCO World Heritage Site, it attracts visitors worldwide, offering insight into the Mughal lifestyle, values, and artistry. The intricate carvings, ornamental inlays, and calligraphy throughout the complex narrate stories of royalty, devotion, and craftsmanship, making it a living cultural repository. Humayun's Tomb thus represents both historical memory and cultural continuity, bridging centuries of Indian heritage with contemporary appreciation for monumental artistry.",
            ticketPrice: {
                domestic: "₹40 per adult",
                foreigner: "$10 per adult",
                children: "Free for children below 15",
            },
            visitingHours: "6:00 AM - 6:00 PM (Closed on Fridays)",
            specialFacts: [
                "First garden-tomb in India",
                "UNESCO World Heritage Site",
                "Designed by Persian architect Mirak Mirza Ghiyas",
                "Contains the tombs of several Mughal emperors and their family members",
                "Extensive Charbagh gardens inspired later Mughal monuments",
                "The central dome rises to 42 feet, demonstrating architectural mastery",
                "Integration of red sandstone and white marble is unique to early Mughal design",
            ],
        },
        spots: [
            {
                name: "Main Mausoleum",
                lat: 28.5934,
                lng: 77.2508,
                description: {
                    en: "The central tomb is a grand double-domed structure made of red sandstone with white marble inlay, featuring arched corridors and intricate carvings. It houses the tomb of Emperor Humayun and several other royal family members. The layout exemplifies Mughal symmetry and is surrounded by carefully designed Charbagh gardens that divide the space into four quadrants, symbolizing paradise in Islamic tradition. Visitors can appreciate the blend of Persian architectural influence and Indian craftsmanship, and the site offers insight into 16th-century Mughal funerary practices.",
                    hi: "केंद्रीय मकबरा एक भव्य दोहरी गुंबद वाली संरचना है, जो लाल बलुआ पत्थर और सफेद संगमरमर के इनले से बना है, जिसमें मेहराबदार गलियारे और जटिल नक्काशी शामिल हैं। यह सम्राट हुमायूं और कई अन्य शाही परिवार के सदस्यों की कब्रों का घर है। यह लेआउट मुगल सममिति का प्रतीक है और चारबाग उद्यानों से घिरा है, जो इस्लामी परंपरा में स्वर्ग का प्रतीक हैं। आगंतुक फारसी वास्तुकला और भारतीय शिल्पकला का मिश्रण देख सकते हैं और 16वीं सदी के मुगल मृत्युपरक रीति-रिवाजों की जानकारी प्राप्त कर सकते हैं।",
                },
            },
            {
                name: "Nila Gumbad",
                lat: 28.5931,
                lng: 77.2510,
                description: {
                    en: "Nila Gumbad, meaning 'Blue Dome,' is a smaller tomb within the Humayun’s Tomb complex distinguished by its vivid blue-painted dome and intricate latticework. It represents the decorative innovation of early Mughal architecture and provides insight into ornamental trends and construction techniques of the 16th century. Visitors often admire the contrast between the bright dome and surrounding red sandstone structures, as well as the meticulous stone carving that adorns its walls.",
                    hi: "नीला गुंबद, जिसका अर्थ है 'नीला गुंबद', हुमायूं के मकबरे परिसर के भीतर एक छोटा मकबरा है, जिसे इसके जीवंत नीले रंग के गुंबद और जटिल जाली कार्य द्वारा पहचाना जाता है। यह प्रारंभिक मुगल वास्तुकला के सजावटी नवाचार का प्रतिनिधित्व करता है और 16वीं सदी की सजावटी प्रवृत्तियों और निर्माण तकनीकों की जानकारी प्रदान करता है। आगंतुक अक्सर उज्ज्वल गुंबद और आसपास के लाल बलुआ पत्थर की संरचनाओं के बीच विपरीतता की प्रशंसा करते हैं।",
                },
            },
            {
                name: "Charbagh Garden",
                lat: 28.5932,
                lng: 77.2509,
                description: {
                    en: "The Charbagh Garden is a Persian-style formal garden divided into four quadrants by raised pathways and water channels, symbolizing paradise. It surrounds the central mausoleum, creating a serene and symmetrical environment. Visitors can walk along the pathways, observe ornamental fountains, and appreciate the Mughal philosophy of blending architecture with landscape. The garden design influenced many subsequent Mughal tombs and palaces, highlighting the integration of nature, aesthetics, and spiritual symbolism in Mughal culture.",
                    hi: "चारबाग उद्यान एक फारसी शैली का औपचारिक उद्यान है, जिसे ऊँचे रास्तों और जल चैनलों द्वारा चार भागों में विभाजित किया गया है, जो स्वर्ग का प्रतीक है। यह केंद्रीय मकबरे के चारों ओर फैला हुआ है, जिससे शांत और सममित वातावरण बनता है। आगंतुक रास्तों पर चल सकते हैं, सजावटी फव्वारे देख सकते हैं और वास्तुकला को परिदृश्य के साथ जोड़ने के मुगल दर्शन की सराहना कर सकते हैं।",
                },
            },
        ],
    }
    ,

    {
        siteId: "sun-temple-konark",
        name: "Sun Temple, Konark",
        category: "temple",
        description: "The Sun Temple at Konark, Odisha, built in the 13th century by King Narasimhadeva I of the Eastern Ganga Dynasty, is an iconic example of Kalinga architecture. Designed as a colossal chariot for the Sun God, the temple features 24 intricately carved wheels and seven stone horses, symbolizing the sun’s journey across the sky. The walls are adorned with elaborate sculptures of deities, dancers, musicians, animals, and scenes of daily life, showcasing the artistic brilliance and craftsmanship of the era. The temple’s design reflects advanced knowledge of astronomy, geometry, and religious symbolism, making it a masterpiece of Indian temple architecture. Despite centuries of weathering, it continues to attract pilgrims and tourists worldwide, offering insight into medieval Odisha’s spiritual and cultural life. The temple is also strategically aligned with the movements of the sun, highlighting the builders’ expertise in astronomical observations.",
        era: "13th century",
        builtBy: "King Narasimhadeva I",
        architectureStyle: "Kalinga",
        dynasty: "Eastern Ganga Dynasty",
        location: { state: "Odisha", city: "Konark", coordinates: { lat: 19.8876, lng: 86.0945 } },
        imageUrl: "https://images.pexels.com/photos/29065084/pexels-photo-29065084.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/sun-temple-konark.glb",
        filters: {
            era: "13th century",
            builtBy: "King Narasimhadeva I",
            architectureStyle: "Kalinga",
            descriptionDetail: "The temple is designed as a colossal chariot of the Sun God, with intricate carvings and astronomical alignments.",
            festivals: [
                "Chandrabhaga Mela – an annual festival celebrated in February on the banks of the Chandrabhaga River, attracting thousands of devotees who gather to worship the Sun God and participate in traditional rituals and cultural performances."
            ],
            rituals: [
                "Daily morning and evening puja performed by priests",
                "Offering of flowers and sacred water to the Sun God",
                "Special ceremonial rituals during festivals and auspicious days"
            ],
            timings: { open: "06:00 AM", close: "06:00 PM" },
            culturalSignificance: "A major pilgrimage site and UNESCO World Heritage Site, the Sun Temple reflects India’s rich cultural heritage, advanced artistry, and astronomical knowledge, symbolizing devotion, architectural excellence, and historical grandeur.",
            historicalSignificance: "Constructed in the 13th century under King Narasimhadeva I, the temple represents the pinnacle of Eastern Ganga dynasty architecture. Its design as a chariot for the Sun God and detailed carvings serve as a testament to the ingenuity, religious devotion, and craftsmanship of medieval Odisha.",
            specialFacts: [
                "24 wheels carved in stone, each representing an hour of the day",
                "Seven stone horses pulling the chariot, symbolizing the days of the week",
                "UNESCO World Heritage Site recognized for exceptional architecture",
                "Elaborate carvings depict dancers, musicians, deities, and animals",
                "Aligned with the movement of the sun, showing astronomical precision",
                "Originally built entirely of Khondalite rocks"
            ]
        },
        spots: [
            {
                name: "Main Chariot Structure",
                lat: 19.8877,
                lng: 86.0946,
                description: {
                    en: "The main sanctum designed as a gigantic chariot with 24 wheels and seven stone horses, representing the Sun God's celestial vehicle.",
                    hi: "मुख्य मंदिर विशाल रथ के रूप में, 24 पहियों और सात पत्थर के घोड़ों के साथ, सूर्य देव के आकाशीय वाहन का प्रतीक।"
                }
            },
            {
                name: "Natya Mandapa",
                lat: 19.8875,
                lng: 86.0947,
                description: {
                    en: "The dancing hall featuring intricate carvings of dancers, musicians, and performers, highlighting the temple’s cultural vibrancy.",
                    hi: "नृत्य मंडप जिसमें नर्तकियों, संगीतकारों और कलाकारों की जटिल नक्काशी, मंदिर की सांस्कृतिक जीवंतता को दर्शाती है।"
                }
            },
            {
                name: "Arka Tirtha (Sun God Shrine)",
                lat: 19.8878,
                lng: 86.0944,
                description: {
                    en: "A sacred shrine near the temple where devotees perform rituals dedicated to the Sun God.",
                    hi: "मंदिर के पास एक पवित्र स्थल जहाँ भक्त सूर्य देव को समर्पित अनुष्ठान करते हैं।"
                }
            }
        ]
    }
    ,

    // ===== Badrinath Temple (Temple) =====
    {
        siteId: "badrinath-temple",
        name: "Badrinath Temple",
        category: "temple",
        description: "Char Dham pilgrimage site in Uttarakhand, dedicated to Lord Vishnu.",
        era: "9th century (rebuilt later)",
        dynasty: "Adi Shankaracharya (established)",
        architectureStyle: "Himalayan Architecture",
        location: { state: "Uttarakhand", city: "Badrinath", coordinates: { lat: 30.7433, lng: 79.4930 } },
        imageUrl: "https://images.pexels.com/photos/15017640/pexels-photo-15017640.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/badrinath-temple.glb",
        filters: {
            festivals: ["Char Dham Yatra"],
            rituals: ["Abhishekam", "Aarti", "Prasad distribution"],
            timings: { open: "04:00", close: "18:00" },
            culturalSignificance: "Pilgrimage site attracting thousands.",
            historicalSignificance: "Rebuilt by Adi Shankaracharya.",
            specialFacts: ["Located along Alaknanda River", "One of Char Dham temples"]
        },
        spots: [
            { name: "Main Sanctum", lat: 30.7434, lng: 79.4931 },
            { name: "Tapt Kund", lat: 30.7430, lng: 79.4928 }
        ]
    },

    // ===== Kamakhya Temple (Temple) =====
    {
        siteId: "kamakhya-temple",
        name: "Kamakhya Temple",
        category: "temple",
        description: "A revered Shakti Peetha temple in Guwahati, Assam, dedicated to Goddess Kamakhya.",
        era: "8th century (rebuilt in 17th century)",
        dynasty: "Ahom Kingdom",
        architectureStyle: "Nilachal type (Assamese)",
        location: { state: "Assam", city: "Guwahati", coordinates: { lat: 26.1666, lng: 91.7066 } },
        imageUrl: "https://images.pexels.com/photos/30561769/pexels-photo-30561769.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/kamakhya-temple.glb",
        filters: {
            festivals: ["Ambubachi Mela"],
            rituals: ["Daily puja"],
            timings: { open: "05:00", close: "20:00" },
            culturalSignificance: "Important Shakti Peetha and pilgrimage site.",
            historicalSignificance: "Rebuilt in 17th century by Ahom Kingdom.",
            specialFacts: ["Tantric rituals observed", "Major festivals attract nationwide pilgrims"]
        },
        spots: [
            { name: "Main Sanctum", lat: 26.1667, lng: 91.7067 },
            { name: "Nilachal Hills Viewpoint", lat: 26.1670, lng: 91.7070 }
        ]
    },

    // ===== Qutub Minar (Monument) =====
    {
        siteId: "qutub-minar",
        name: "Qutub Minar",
        category: "monument",
        description: "Delhi's iconic minaret and a UNESCO World Heritage Site, a masterpiece of Indo-Islamic architecture.",
        era: "12th century",
        dynasty: "Delhi Sultanate",
        architectureStyle: "Indo-Islamic",
        location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.5245, lng: 77.1855 } },
        imageUrl: "https://images.pexels.com/photos/15877251/pexels-photo-15877251.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/qutub-minar.glb",
        filters: {
            historicalSignificance: "Symbol of Muslim rule in Northern India and a UNESCO World Heritage Site.",
            architectureDetails: "Fluted cylindrical shafts, five storeys with decreasing diameters, balconies with stalactite ornamentation, intricate carvings and Quranic inscriptions.",
            culturalSignificance: "Hosts Qutub Festival; reflects Delhi's heritage and architectural excellence.",
            specialFacts: ["Tallest brick minaret in the world", "Construction started by Qutb-ud-din Aibak and completed by Firuz Shah Tughlaq"]
        },
        spots: [
            { name: "Qutub Minar Main Tower", lat: 28.524504, lng: 77.185575 },
            { name: "Iron Pillar", lat: 28.524695, lng: 77.185057 },
            { name: "Quwwat-ul-Islam Mosque", lat: 28.524169, lng: 77.185833 },
            { name: "Alai Darwaza", lat: 28.525227, lng: 77.186554 }
        ]
    },

    // ===== Rani ki Vav (Monument) =====
    {
        siteId: "rani-ki-vav",
        name: "Rani ki Vav",
        category: "monument",
        description: "A UNESCO World Heritage site in Patan, Gujarat, famous for its intricately carved stepwell built during the Solanki dynasty.",
        era: "11th century",
        dynasty: "Solanki",
        architectureStyle: "Stepwell architecture (Maru-Gurjara style)",
        location: { state: "Gujarat", city: "Patan", coordinates: { lat: 23.8498, lng: 72.1260 } },
        imageUrl: "https://images.pexels.com/photos/28195147/pexels-photo-28195147.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/rani-ki-vav.glb",
        filters: {
            historicalSignificance: "Built by Queen Udayamati in memory of King Bhimdev I; showcases the grandeur of the Solanki dynasty.",
            architectureDetails: "Seven-story stepwell with ornate sculptures of gods, goddesses, and mythological figures; intricate carvings on walls, pillars, and steps.",
            culturalSignificance: "Reflects ancient water management systems and artistic excellence; attracts historians, architects, and tourists.",
            specialFacts: ["Longest stepwell in India", "Restored and preserved as a UNESCO World Heritage Site"]
        },
        spots: [
            { name: "Entrance Pavilion", lat: 23.85010, lng: 72.12585 },
            { name: "Main Stepwell", lat: 23.84975, lng: 72.12605 },
            { name: "Sculptural Panels", lat: 23.84960, lng: 72.12595 },
            { name: "Temple Area", lat: 23.84990, lng: 72.12620 }
        ]
    },

    // ===== Red Fort (Fort) =====
    {
        siteId: "red-fort",
        name: "Red Fort",
        category: "fort",
        description: "A UNESCO World Heritage site in Delhi, iconic for its massive red sandstone walls and Mughal architecture.",
        era: "17th century",
        dynasty: "Mughal",
        architectureStyle: "Mughal",
        location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.6562, lng: 77.2410 } },
        imageUrl: "https://images.pexels.com/photos/6776755/pexels-photo-6776755.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/red-fort.glb",
        filters: {
            historicalSignificance: "Constructed by Emperor Shah Jahan; served as the main residence of the Mughal emperors for over 200 years.",
            architectureDetails: "Massive red sandstone walls; Lahore Gate; Diwan-i-Aam and Diwan-i-Khas halls; blend of Persian, Timurid, and Indian architectural styles.",
            culturalSignificance: "Venue for India's Independence Day celebrations; symbol of Mughal imperial power and Delhi’s rich history.",
            specialFacts: ["Declared a UNESCO World Heritage Site in 2007", "Lahore Gate is the main ceremonial entrance"]
        },
        spots: [
            { name: "Lahore Gate", lat: 28.65622, lng: 77.24105 },
            { name: "Diwan-i-Aam", lat: 28.65640, lng: 77.24125 },
            { name: "Diwan-i-Khas", lat: 28.65660, lng: 77.24140 },
            { name: "Moti Masjid", lat: 28.65680, lng: 77.24110 }
        ]
    },
    {
        siteId: "thirunandikkara-cave-temple",
        name: "Thirunandikkara Cave Temple",
        category: "temple",
        description: "An ancient rock-cut temple in Kerala dedicated to Lord Shiva, known for its 8th-century murals and Dravidian architecture.",
        era: "8th century",
        dynasty: "Chera Dynasty",
        architectureStyle: "Dravidian rock-cut",
        location: { state: "Kerala", city: "Kanyakumari District", coordinates: { lat: 8.2300, lng: 77.1300 } },
        imageUrl: "/images/Thirunandikkara-Cave-Temple.jpg",
        model3DUrl: "/3d/thirunandikkara-cave-temple.glb",
        filters: {
            festivals: ["Maha Shivaratri"],
            rituals: ["Daily puja", "Special abhishekam during festivals"],
            timings: { open: "06:00", close: "18:00" },
            culturalSignificance: "Important site for Kerala’s mural art and early rock-cut architecture.",
            historicalSignificance: "Built during the Chera period, it preserves ancient inscriptions and murals.",
            specialFacts: ["Famous for rare 8th-century murals", "Small rock-cut cave temple with Shiva lingam inside"]
        },
        spots: [
            { name: "Main Sanctum", lat: 8.2301, lng: 77.1301 },
            { name: "Murals Wall", lat: 8.2300, lng: 77.1302 },
            { name: "Rock-cut Entrance", lat: 8.2299, lng: 77.1299 }
        ]
    },
    {
        siteId: "baijnath-temple",
        name: "Baijnath Temple",
        category: "temple",
        description: "12th-century temple in Bageshwar, Uttarakhand, dedicated to Lord Shiva, built by the Katyuri dynasty.",
        era: "12th century",
        dynasty: "Katyuri Dynasty",
        architectureStyle: "Nagara style (Himalayan variant)",
        location: { state: "Uttarakhand", city: "Bageshwar", coordinates: { lat: 29.8869, lng: 79.7676 } },
        imageUrl: "/images/baijnath.webp",
        model3DUrl: "/3d/baijnath-temple.glb",
        filters: {
            festivals: ["Mahashivratri", "Shravan Month Celebrations"],
            rituals: ["Daily Aarti", "Pradosh Puja"],
            timings: { open: "05:00", close: "20:00" },
            culturalSignificance: "Major Shiva temple of Uttarakhand, attracts devotees from nearby regions.",
            historicalSignificance: "Constructed by the Katyuri kings in the 12th century; exemplifies Himalayan Nagara architecture.",
            specialFacts: ["Temple carved from stone with intricate sculptures", "Located on the banks of Gomti River", "One of the few surviving Katyuri-era temples in the region"]
        },
        spots: [
            { name: "Main Sanctum", lat: 29.8870, lng: 79.7677 },
            { name: "Nandi Statue Area", lat: 29.8868, lng: 79.7675 },
            { name: "Temple Courtyard", lat: 29.8869, lng: 79.7676 }
        ]
    },
    {
        siteId: "assam-state-museum",
        name: "Assam State Museum",
        category: "museum",
        description: `The Assam State Museum in Guwahati is a magnificent repository of Assam’s rich cultural and historical heritage. Established in 1940 by the Kamarupa Anusandhan Samiti and later handed to the Assam State Government in 1953, the museum has become a premier destination for history enthusiasts and culture seekers. It houses an extensive and rare collection of sculptures, folk art, crafts, natural history items, arms, epigraphy, and anthropological exhibits, giving visitors a holistic insight into the region’s past. Among its remarkable artifacts are ivory paintings, ancient coins, bamboo crafts, traditional musical instruments, royal garments, and ceremonial tools that narrate the story of Assam’s art, craftsmanship, and royal traditions. The museum also preserves tribal arts and manuscripts, making it a vital educational and research hub. The on-site library further enriches the experience with a vast collection of journals, books, and periodicals on culture, mythology, art, and biographies. Visitors can enjoy a detailed exploration of its galleries, take photographs of iconic displays, and immerse themselves in Assam’s historical tapestry.`,
        location: {
            state: "Assam",
            city: "Guwahati",
            address: "GNB Rd, near Dighalipukhuri, Mawhati, Ambari, Guwahati, Assam 781001, India",
            coordinates: { lat: 26.1470, lng: 91.7420 }
        },
        imageUrl: "https://indiano.travel/wp-content/uploads/2022/02/Beautiful-inside-view-of-Assam-state-museum..webp",
        model3DUrl: "/3d/assam-state-museum.glb",
        filters: {
            architectureDetails: "Colonial-style building with spacious halls and galleries; designed to highlight local art, artifacts, and heritage.",
            culturalSignificance: "A central hub for Assam's culture, crafts, and historical education; popular among tourists and scholars.",
            specialArtifacts: [
                "Ivory paintings",
                "Ancient coins",
                "Bamboo crafts",
                "Traditional musical instruments",
                "Royal garments",
                "Tribal arts and manuscripts"
            ],
            exhibitions: [
                "Permanent art and history exhibitions",
                "Rotating cultural programs",
                "Special thematic exhibits"
            ],
            estimatedVisitingTime: "1 hour"
        },
        spots: [
            { name: "Main Exhibition Hall", lat: 26.14710, lng: 91.74205 },
            { name: "Ahom Artifacts Gallery", lat: 26.14720, lng: 91.74215 },
            { name: "Tribal Arts Section", lat: 26.14705, lng: 91.74195 },
            { name: "Museum Entrance", lat: 26.14700, lng: 91.74200 },
            { name: "Library Section", lat: 26.14712, lng: 91.74210 }
        ],
        museumExtras: {
            history: "Originally called Assam Provincial Museum, established by Kamarupa Anusandhan Samiti in 1940 by founder Late Kanklal Baruah. Transferred to Assam State Government in 1953.",
            openingHours: {
                summer: "10:00 am – 5:00 pm",
                winter: "10:00 am – 4:30 pm"
            },
            entryFees: "Rs. 10",
            nearbyRestaurants: [
                "Silk Route Restaurant",
                "Gopal Maharaj Restaurant",
                "Fat Belly, Dighalipukhuri",
                "Polynightingale Restaurant",
                "The Table Talk Cafe",
                "11th Avenue Cafe Bistro"
            ],
            nearbyHotels: [
                "Hotel Lilawati Grand",
                "Blue Moon Hotel",
                "Hotel Prince B",
                "Chandrupal Lodging",
                "Hotel Prince"
            ],
            howToReach: {
                railway: "Nearest station: Guwahati railway station, 1.4 km (~4 mins drive).",
                airport: "Nearest airport: Lokpriya Gopinath Bordoloi airport, 22.2 km (~1 hr 30 mins).",
                road: "Accessible via bus, cab, or auto-rickshaw from Guwahati city."
            },
            tips: [
                "Carry water bottles and tissue.",
                "Carry necessary personal items.",
                "Photography is allowed in most galleries, but check signage.",
                "Visit the library for rare manuscripts and periodicals."
            ]
        },
        createdAt: new Date()
    }

    ,
    {
        siteId: "national-museum-delhi",
        name: "National Museum, Delhi",
        category: "museum",
        description: "One of India’s largest museums, showcasing artifacts spanning over 5,000 years of Indian history and culture.",
        era: "20th century",
        dynasty: "Modern",
        architectureStyle: "Colonial and Modern",
        location: { state: "Delhi", city: "New Delhi", coordinates: { lat: 28.6126, lng: 77.2197 } },
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4d/India_national_museum_01.jpg?download",
        model3DUrl: "/3d/national-museum-delhi.glb",
        filters: {
            historicalSignificance: "Houses rare artifacts from pre-historic era, Indus Valley Civilization, Mughal and colonial periods.",
            architectureDetails: "Large, sprawling museum complex with multiple galleries; blend of modern and colonial design.",
            culturalSignificance: "Preserves India’s rich heritage and serves as an important educational and tourist destination.",
            specialFacts: ["Founded in 1949", "Contains over 200,000 works of art, including sculptures, manuscripts, and textiles"]
        },
        spots: [
            { name: "Prehistoric Gallery", lat: 28.61265, lng: 77.21970 },
            { name: "Sculpture Gallery", lat: 28.61270, lng: 77.21975 },
            { name: "Textile Gallery", lat: 28.61260, lng: 77.21980 },
            { name: "Museum Entrance", lat: 28.61255, lng: 77.21965 }
        ]
    }
];


mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB connected. Seeding data...");
        await Monument.deleteMany();
        await Monument.insertMany(monuments);
        console.log("✅ Seed complete");
        process.exit();
    })
    .catch(err => console.log("❌ Seed error:", err));
