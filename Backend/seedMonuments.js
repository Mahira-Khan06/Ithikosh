// backend/seedMonuments.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Monument from "./models/monuments.js";

dotenv.config();

const monuments = [
    {
        "siteId": "brihadeeswarar-temple",
        "name": "Brihadisvara Temple",
        "category": "temple",
        "description": "Brihadisvara Temple, also known as Brihadeeswarar Temple, is a monumental Hindu temple dedicated to Lord Shiva, located in Thanjavur, Tamil Nadu, India. Constructed in 1010 CE by the Chola emperor Raja Raja Chola I, this UNESCO World Heritage Site exemplifies the zenith of Dravidian architecture. The temple's towering vimana (central dome) rises to 66 meters, making it one of the tallest in India. The structure is renowned for its massive granite blocks, intricate carvings, and the 81.3-tonne monolithic dome atop the sanctum. The temple complex houses several shrines, a massive courtyard, and a 30-meter-high gopuram (gateway tower). Brihadisvara Temple stands as a testament to the grandeur of the Chola dynasty and continues to be a center of worship and cultural heritage.",
        "era": "11th century",
        "dynasty": "Chola",
        "architectureStyle": "Dravidian",
        "location": {
            "state": "Tamil Nadu",
            "city": "Thanjavur",
            "coordinates": { "lat": 10.7828, "lng": 79.1317 }
        },
        "imageUrl": "https://images.pexels.com/photos/5124396/pexels-photo-5124396.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        "model3DUrl": "/3d/brihadisvara-temple.glb",
        "filters": {
            "festivals": ["Maha Shivaratri", "Navaratri"],
            "rituals": ["Abhishekam", "Arati", "Pradakshina"],
            "timings": { "open": "06:00", "close": "12:30", "reopen": "16:00", "close": "20:30" },
            "culturalSignificance": "Brihadisvara Temple is a significant center for Shaiva worship and a symbol of the Chola dynasty's architectural and cultural achievements. It attracts devotees and tourists alike, offering insights into ancient Tamil culture and religious practices.",
            "historicalSignificance": "Built by Raja Raja Chola I in 1010 CE, the temple showcases the zenith of Chola architecture and engineering. It has stood the test of time, reflecting the grandeur and devotion of the era.",
            "specialFacts": [
                "One of the largest temples in India",
                "UNESCO World Heritage Site",
                "The central dome weighs approximately 81.3 tonnes",
                "Features a massive Nandi statue carved from a single stone",
                "The temple's architecture is a masterpiece of Dravidian design"
            ]
        },
        "spots": [
            { "name": "Main Sanctum", "lat": 10.7828, "lng": 79.1317 },
            { "name": "Nandi Mandapa", "lat": 10.7830, "lng": 79.1315 },
            { "name": "Thanjavur Palace", "lat": 10.7840, "lng": 79.1320 }
        ]
    }
    ,

    // ===== Lodhi Garden (Monument/Park) =====
    {
        siteId: "lodhi-garden",
        name: "Lodhi Garden",
        category: "monument",
        description:
            "Lodhi Garden, located in the heart of New Delhi, India, is a serene blend of nature and history, spread across 90 acres. It houses the tombs of prominent 15th- and 16th-century rulers from the Sayyid and Lodhi dynasties, including Mohammed Shah and Sikandar Lodhi. The garden represents a unique fusion of Indo-Islamic architecture and landscaped greenery, offering both archaeological and recreational value. Strolling through its tree-lined pathways, visitors encounter domed mausoleums, ancient bridges, and intricately designed stone pavilions surrounded by lush flora and tranquil water bodies. The park was landscaped during the British period in 1936 and named ‘Lodhi Garden’ after the Lodhi rulers. It is now a popular heritage site for morning walks, picnics, and photography, showcasing Delhi’s layered history where medieval architecture coexists with modern urban life. The combination of historic monuments and natural beauty makes it a timeless oasis amid the city’s bustle, reflecting the continuity of Delhi’s cultural and environmental heritage.",
        era: "15th–16th century",
        builtBy: "Sayyid and Lodhi Dynasties",
        architectureStyle:
            "Lodhi Garden’s monuments exemplify the Indo-Islamic architectural style of the late Delhi Sultanate period. The structures are built primarily of grey sandstone, characterized by domed roofs, octagonal layouts, and decorative plasterwork. The Tomb of Mohammed Shah, with its octagonal base, ornate chhatris, and lotus finial, exhibits the fusion of Hindu and Islamic design elements. Sikandar Lodhi’s Tomb, enclosed within a walled garden, reflects early Mughal influences with its symmetrical planning and arched entrances. The garden also features the Athpula Bridge, a stone structure with multiple arches spanning a small water channel, representing the functional engineering of the era. The overall spatial organization emphasizes symmetry and simplicity, while the blend of architecture and landscaped greenery illustrates the evolution of Delhi’s heritage from medieval fortifications to colonial landscaping aesthetics.",
        location: {
            state: "Delhi",
            city: "New Delhi",
            address: "Lodhi Road, Lodhi Estate, New Delhi",
            coordinates: { lat: 28.5930, lng: 77.2195 },
        },
        imageUrl:
            "https://images.pexels.com/photos/12006273/pexels-photo-12006273.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/lodhi-garden.glb",
        filters: {
            historicalSignificance:
                "Lodhi Garden holds immense historical significance as it preserves the architectural legacy of the Sayyid and Lodhi dynasties, who ruled Delhi before the rise of the Mughals. The monuments within the garden, such as the Tombs of Mohammed Shah and Sikandar Lodhi, exemplify the architectural transition between the Delhi Sultanate and early Mughal styles. The presence of these mausoleums in a landscaped environment represents one of the earliest integrations of funerary monuments within gardens in India. Restored during British rule in 1936, Lodhi Garden became a public heritage park, symbolizing both preservation and transformation of Delhi’s medieval architecture. It stands as a testimony to the city’s continuous urban evolution and its layered historical fabric, connecting modern Delhi with its pre-Mughal roots.",
            culturalSignificance:
                "Lodhi Garden serves as a cultural landmark of Delhi, representing the coexistence of history, nature, and community life. The park’s expansive lawns, ancient tombs, and shaded pathways provide a peaceful retreat for residents and tourists alike. It is a hub for cultural walks, heritage photography, yoga sessions, and open-air gatherings, blending the rhythms of contemporary city life with echoes of medieval Delhi. The monuments, adorned with Islamic calligraphy and geometric motifs, offer insights into the artistic traditions of the Sultanate period. Beyond architecture, Lodhi Garden plays a vital cultural role in promoting environmental consciousness and heritage preservation. Its harmonious balance between history and greenery makes it a living example of Delhi’s enduring spirit and its connection between past and present.",
            ticketPrice: {
                domestic: "Free entry",
                foreigner: "Free entry",
                children: "Free for all ages",
            },
            visitingHours: "5:00 AM - 8:00 PM (Open all days)",
            specialFacts: [
                "Built during the rule of the Sayyid and Lodhi dynasties",
                "Contains tombs of Mohammed Shah and Sikandar Lodhi",
                "Features the Athpula Bridge with eight arches",
                "Landscaped during British rule in 1936",
                "A major heritage and recreational park in Delhi",
                "Exemplifies early Indo-Islamic architectural style",
                "Serves as a cultural and ecological landmark in modern Delhi",
            ],
        },
        spots: [
            {
                name: "Tomb of Mohammed Shah",
                lat: 28.5928,
                lng: 77.2193,
                description: {
                    en: "The Tomb of Mohammed Shah, the last ruler of the Sayyid dynasty, is one of the most prominent monuments in Lodhi Garden. It features an octagonal design with elegant chhatris, domed roofs, and corner turrets, representing early Indo-Islamic architecture. The tomb’s lotus finial and decorative carvings highlight a fusion of Persian and Indian styles. Surrounded by trees and lawns, it stands as a symbol of Delhi’s pre-Mughal artistic excellence and historical continuity.",
                    hi: "मोहम्मद शाह का मकबरा, सैयद वंश के अंतिम शासक का मकबरा, लोधी गार्डन के सबसे प्रमुख स्मारकों में से एक है। इसमें अष्टकोणीय डिज़ाइन, सुंदर छतरियाँ, गुंबददार छतें और कोने के बुर्ज हैं, जो प्रारंभिक इंडो-इस्लामिक वास्तुकला का उदाहरण हैं। मकबरे का कमल कलश और सजावटी नक्काशी फारसी और भारतीय शैलियों के मिश्रण को दर्शाते हैं। पेड़ों और लॉन से घिरा यह मकबरा दिल्ली की प्राचीन कलात्मक उत्कृष्टता और ऐतिहासिक निरंतरता का प्रतीक है।",
                },
            },
            {
                name: "Sikandar Lodhi’s Tomb",
                lat: 28.5934,
                lng: 77.2197,
                description: {
                    en: "The Tomb of Sikandar Lodhi, built in 1517, is an early example of the Mughal garden-tomb concept. Enclosed within a square walled garden, the structure is simple yet symmetrical, with arched entrances and a prominent dome. The surrounding pathways and lawns evoke tranquility and harmony, embodying the evolution of funerary architecture in India. It is considered the first garden-tomb in Delhi, preceding the architectural grandeur of the Mughal period.",
                    hi: "सिकंदर लोधी का मकबरा, जो 1517 में बनाया गया था, मुगल उद्यान-मकबरा अवधारणा का प्रारंभिक उदाहरण है। एक चौकोर दीवारों वाले बगीचे के भीतर स्थित यह संरचना सरल लेकिन सममित है, जिसमें मेहराबदार प्रवेश द्वार और प्रमुख गुंबद हैं। आसपास के रास्ते और लॉन शांति और सामंजस्य का वातावरण बनाते हैं, जो भारत में मृत्युपरक वास्तुकला के विकास का प्रतीक है। इसे दिल्ली का पहला उद्यान-मकबरा माना जाता है, जो मुगल युग की भव्यता से पहले बना था।",
                },
            },
            {
                name: "Athpula Bridge",
                lat: 28.5932,
                lng: 77.2198,
                description: {
                    en: "Athpula, meaning 'eight piers', is a 16th-century stone bridge within Lodhi Garden. It features eight arches that span a small water body, once part of the garden’s irrigation system. The bridge not only served a functional purpose but also enhanced the garden’s aesthetic symmetry. Its weathered stone surface and robust structure make it one of the few surviving medieval bridges in Delhi, reflecting the engineering and design skills of the Sultanate period.",
                    hi: "अठपुला, जिसका अर्थ है 'आठ स्तंभ', लोधी गार्डन के भीतर स्थित 16वीं सदी का एक पत्थर का पुल है। इसमें आठ मेहराबें हैं जो एक छोटे जलाशय पर फैली हुई हैं, जो कभी बगीचे की सिंचाई प्रणाली का हिस्सा थीं। यह पुल न केवल कार्यात्मक था बल्कि बगीचे की सौंदर्यपूर्ण सममिति को भी बढ़ाता था। इसका मौसम से घिसा हुआ पत्थर और मजबूत संरचना इसे दिल्ली के कुछ बचे हुए मध्यकालीन पुलों में से एक बनाते हैं, जो सुल्तान काल की इंजीनियरिंग और डिजाइन कुशलता को दर्शाते हैं।",
                },
            },
        ],
    }
    ,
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
        description:
            "Badrinath Temple, nestled in the Garhwal Himalayas of Uttarakhand, India, is one of the most sacred and revered pilgrimage destinations in Hinduism, forming a central part of the Char Dham Yatra. Dedicated to Lord Vishnu, known here as Badri Narayan, the temple is located along the banks of the Alaknanda River at an elevation of approximately 3,300 meters. According to legend, the temple was established by Adi Shankaracharya in the 9th century to revive Hindu worship and spiritual practices in the region. Over the centuries, it has undergone several reconstructions due to natural calamities, with the current structure featuring stone and vividly painted wooden architecture that harmoniously blends with the surrounding snow-capped mountains. The temple’s sanctum houses a black stone idol of Lord Vishnu in Padmasana posture, adorned with traditional garlands and ornaments, and is flanked by idols of Nar and Narayan. Badrinath Temple is a hub of spiritual activity, attracting thousands of devotees during the pilgrimage season, who perform rituals such as Abhishekam, Aarti, and Prasad distribution. Beyond its religious significance, the temple exemplifies Himalayan architecture adapted to extreme mountain conditions, with vibrant facades, conical roofs, and intricately carved wooden panels reflecting both local and broader Indian craftsmanship. Culturally, the temple serves as a living repository of faith, hosting festivals, seasonal pilgrimages, and traditional rituals that connect contemporary devotees to centuries of Himalayan spiritual heritage. Its location amidst high-altitude valleys, with natural springs like Tapt Kund and Narad Kund nearby, underscores the integration of natural landscapes with sacred spaces, embodying the Hindu principle of harmony between divinity and nature. Badrinath Temple is not just a religious landmark but a symbol of resilience, devotion, and cultural continuity, preserving the traditions and architectural ingenuity of the Indian Himalayas while providing spiritual solace and inspiration to all who visit.",
        era: "9th century (rebuilt later)",
        dynasty: "Adi Shankaracharya (established)",
        architectureStyle: "Himalayan Architecture",
        location: {
            state: "Uttarakhand",
            city: "Badrinath",
            coordinates: { lat: 30.7433, lng: 79.4930 }
        },
        imageUrl: "https://images.pexels.com/photos/15017640/pexels-photo-15017640.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/badrinath-temple.glb",
        filters: {
            festivals: ["Char Dham Yatra", "Mata Murti Ka Mela"],
            rituals: ["Abhishekam", "Aarti", "Prasad distribution"],
            timings: { open: "04:00", close: "18:00" },
            culturalSignificance:
                "Badrinath Temple is a cultural epicenter of the Garhwal region, symbolizing the continuity of Himalayan spiritual traditions. It attracts thousands of pilgrims annually and serves as a center for Vedic rituals, festivals, and religious education, highlighting the intersection of devotion, art, and community life in the Himalayas.",
            historicalSignificance:
                "Established by Adi Shankaracharya in the 9th century, Badrinath Temple played a crucial role in reviving Hinduism in the region. The temple has endured centuries of natural challenges and reconstructions, preserving centuries-old traditions, religious texts, and Himalayan architectural styles, marking it as a historical and spiritual beacon.",
            specialFacts: [
                "Located along the Alaknanda River in the Garhwal Himalayas",
                "One of the four Char Dham pilgrimage temples",
                "Closed during winter months due to heavy snowfall",
                "Priests belong to the Namboodiri Brahmin community from Kerala",
                "Sanctum houses a black stone idol of Lord Vishnu in Padmasana posture",
                "Surrounded by sacred natural springs like Tapt Kund and Narad Kund"
            ]
        },
        spots: [
            { name: "Main Sanctum (Garbhagriha)", lat: 30.7434, lng: 79.4931 },
            { name: "Tapt Kund (Hot Spring)", lat: 30.7430, lng: 79.4928 },
            { name: "Narad Kund", lat: 30.7432, lng: 79.4929 }
        ]
    }
    ,

    // ===== Kamakhya Temple (Temple) =====
    {
        siteId: "kamakhya-temple",
        name: "Kamakhya Temple",
        category: "temple",
        description:
            "Kamakhya Temple, perched atop the Nilachal Hills in Guwahati, Assam, is one of the most revered Shakti Peetha temples in India, dedicated to Goddess Kamakhya, the embodiment of feminine power and fertility. Believed to have been originally established in the 8th century and rebuilt in the 17th century by the Ahom dynasty, the temple holds immense religious significance for devotees of Shakti worship. The sanctum features a distinctive Nilachal-style architecture with a beehive-shaped shikhara (spire) that is uniquely Assamese, adorned with intricate carvings and vibrant motifs. Kamakhya Temple is especially famous for the Ambubachi Mela, an annual festival celebrating the goddess’ menstruation, attracting thousands of pilgrims from across the country and abroad. The temple complex also encompasses several smaller shrines and sacred tanks, integrated into the rocky hilltop landscape, symbolizing the union of spiritual power and nature. Its Tantric rituals and esoteric practices highlight the temple’s central role in Shakta tradition, emphasizing fertility, cosmic energy, and the divine feminine. Beyond its religious significance, Kamakhya Temple serves as a cultural and historical landmark, representing Assam’s Ahom-era craftsmanship, regional architectural style, and centuries of devotional continuity. The panoramic views from Nilachal Hills provide visitors with a serene and majestic perspective of the surrounding Brahmaputra Valley, further enhancing the spiritual experience. Kamakhya Temple, as both a pilgrimage site and cultural emblem, embodies devotion, tradition, and the harmonious integration of faith with the natural landscape, making it an enduring symbol of India’s sacred heritage.",
        era: "8th century (rebuilt in 17th century)",
        dynasty: "Ahom Kingdom",
        architectureStyle: "Nilachal type (Assamese)",
        location: {
            state: "Assam",
            city: "Guwahati",
            coordinates: { lat: 26.1666, lng: 91.7066 }
        },
        imageUrl: "https://images.pexels.com/photos/30561769/pexels-photo-30561769.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/kamakhya-temple.glb",
        filters: {
            festivals: ["Ambubachi Mela", "Durga Puja"],
            rituals: ["Daily puja", "Tantric rituals", "Offerings to Goddess Kamakhya"],
            timings: { open: "05:00", close: "20:00" },
            culturalSignificance:
                "Kamakhya Temple is a central hub of Shakta worship and Assamese culture. It attracts pilgrims from across India, preserving centuries-old Tantric rituals and local traditions that celebrate feminine energy and fertility.",
            historicalSignificance:
                "Originally established in the 8th century and reconstructed by the Ahom dynasty in the 17th century, Kamakhya Temple is a testimony to Assam's historical and spiritual heritage, reflecting regional architecture and devotional continuity.",
            specialFacts: [
                "One of the 51 Shakti Peethas of India",
                "Famous for Ambubachi Mela celebrating the goddess’ menstruation",
                "Unique Nilachal beehive-shaped architecture",
                "Observes Tantric rituals and esoteric practices",
                "Provides panoramic views of the Brahmaputra valley",
                "Hosts several smaller shrines within the complex"
            ]
        },
        spots: [
            { name: "Main Sanctum", lat: 26.1667, lng: 91.7067 },
            { name: "Nilachal Hills Viewpoint", lat: 26.1670, lng: 91.7070 },
            { name: "Kamakhya Tank", lat: 26.1665, lng: 91.7065 }
        ]
    }
    ,

    // ===== Qutub Minar (Monument) =====
    {
        siteId: "qutub-minar",
        name: "Qutub Minar",
        category: "monument",
        description:
            "Qutub Minar, located in Mehrauli, Delhi, is a towering example of Indo-Islamic architecture and a UNESCO World Heritage Site, standing as a symbol of the Delhi Sultanate's establishment in Northern India. Construction of the minaret began in 1192 by Qutb-ud-din Aibak and was later completed by his successor, Iltutmish, with subsequent restorations by Firuz Shah Tughlaq. The minaret, built primarily of red sandstone and marble, rises to a height of 73 meters, making it the tallest brick minaret in the world. Its five storeys decrease in diameter progressively, and each level is adorned with intricately carved fluted shafts, decorative balconies, and detailed inscriptions from the Quran. The Qutub complex also houses several historically significant structures, including the Iron Pillar, Quwwat-ul-Islam Mosque, and Alai Darwaza, reflecting the fusion of Islamic artistry with local Indian craftsmanship. The complex is an important cultural hub, hosting the annual Qutub Festival that celebrates classical music and dance, thereby linking historical heritage with contemporary arts. Architecturally, the minaret exemplifies precision, symmetry, and ornamental mastery, with motifs and calligraphy that narrate stories of power, devotion, and architectural innovation. Beyond its artistic brilliance, Qutub Minar serves as a testament to the political and religious transformations of 12th- to 14th-century Delhi, providing insight into the Sultanate era’s engineering capabilities and aesthetic sensibilities. Today, it attracts millions of visitors from across the globe, offering both a historical education and a visual spectacle against the backdrop of Delhi’s urban landscape, making it one of India’s most cherished monuments.",
        era: "12th century",
        dynasty: "Delhi Sultanate",
        architectureStyle: "Indo-Islamic",
        location: {
            state: "Delhi",
            city: "Delhi",
            coordinates: { lat: 28.5245, lng: 77.1855 }
        },
        imageUrl: "https://images.pexels.com/photos/15877251/pexels-photo-15877251.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/qutub-minar.glb",
        filters: {
            historicalSignificance:
                "Qutub Minar marks the beginning of Muslim rule in Northern India, symbolizing the establishment of the Delhi Sultanate and serving as a political and religious statement of the era.",
            architectureDetails:
                "The minaret features five progressively narrower storeys with fluted cylindrical shafts, balconies adorned with stalactite brackets, intricate Quranic inscriptions, and geometric and floral motifs carved into red sandstone and marble.",
            culturalSignificance:
                "The Qutub Minar complex hosts the annual Qutub Festival, celebrating classical music and dance, and reflects Delhi’s rich cultural heritage, architectural excellence, and the synthesis of Islamic and Indian artistry.",
            specialFacts: [
                "Tallest brick minaret in the world",
                "Construction started by Qutb-ud-din Aibak and completed by Iltutmish; restored by Firuz Shah Tughlaq",
                "Part of the Qutub complex including Iron Pillar, Quwwat-ul-Islam Mosque, and Alai Darwaza",
                "Design features a blend of Afghan, Persian, and Indian architectural influences",
                "UNESCO World Heritage Site since 1993"
            ]
        },
        spots: [
            { name: "Qutub Minar Main Tower", lat: 28.524504, lng: 77.185575 },
            { name: "Iron Pillar", lat: 28.524695, lng: 77.185057 },
            { name: "Quwwat-ul-Islam Mosque", lat: 28.524169, lng: 77.185833 },
            { name: "Alai Darwaza", lat: 28.525227, lng: 77.186554 }
        ]
    }
    ,

    // ===== Rani ki Vav (Monument) =====
    {
        siteId: "rani-ki-vav",
        name: "Rani ki Vav",
        category: "monument",
        description:
            "Rani ki Vav, located in Patan, Gujarat, is a stunning example of ancient Indian stepwell architecture and a UNESCO World Heritage Site. Constructed in the 11th century by Queen Udayamati in memory of her husband, King Bhimdev I of the Solanki dynasty, this seven-story stepwell showcases the grandeur, artistic excellence, and engineering ingenuity of medieval Gujarat. Designed as an inverted temple, the stepwell not only served as a water reservoir but also as a place for spiritual reflection and social gatherings. The walls, pillars, and steps are adorned with intricately carved sculptures depicting Hindu deities, mythological scenes, celestial beings, and daily life, reflecting both religious devotion and the cultural ethos of the era. The architectural style, known as Maru-Gurjara, combines functional engineering with ornamental brilliance, creating a harmonious interplay of light, shadow, and depth. Rani ki Vav exemplifies advanced water management techniques of the time, demonstrating how aesthetics and utility were seamlessly integrated. Beyond its engineering marvel, the site holds immense cultural and historical significance, attracting scholars, architects, and tourists alike. The stepwell stands as a testament to the Solanki dynasty’s wealth, vision, and patronage of art, while its meticulous preservation allows visitors to appreciate the grandeur of 11th-century Indian craftsmanship. Today, Rani ki Vav not only continues to inspire admiration for its intricate sculptures and architectural mastery but also serves as a symbol of India’s rich heritage and ingenuity, offering a glimpse into the spiritual, social, and artistic life of the medieval period.",
        era: "11th century",
        dynasty: "Solanki",
        architectureStyle: "Stepwell architecture (Maru-Gurjara style)",
        location: {
            state: "Gujarat",
            city: "Patan",
            coordinates: { lat: 23.8498, lng: 72.1260 }
        },
        imageUrl: "https://images.pexels.com/photos/28195147/pexels-photo-28195147.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/rani-ki-vav.glb",
        filters: {
            historicalSignificance:
                "Built by Queen Udayamati in memory of King Bhimdev I, Rani ki Vav represents the grandeur and vision of the Solanki dynasty, highlighting medieval Gujarat’s social, cultural, and religious life.",
            architectureDetails:
                "A seven-story stepwell featuring Maru-Gurjara architecture, adorned with intricately carved sculptures of gods, goddesses, celestial beings, and scenes from Hindu mythology; walls, pillars, and steps display exceptional craftsmanship.",
            culturalSignificance:
                "Rani ki Vav reflects advanced water management techniques, religious devotion, and artistic excellence, attracting historians, architects, pilgrims, and tourists, and preserving India’s medieval heritage.",
            specialFacts: [
                "Longest stepwell in India",
                "UNESCO World Heritage Site",
                "Inverted temple design symbolizing sacred architecture",
                "Seven subterranean levels with elaborately carved sculptures",
                "Served as a water reservoir and a spiritual and social gathering space"
            ]
        },
        spots: [
            { name: "Entrance Pavilion", lat: 23.85010, lng: 72.12585 },
            { name: "Main Stepwell", lat: 23.84975, lng: 72.12605 },
            { name: "Sculptural Panels", lat: 23.84960, lng: 72.12595 },
            { name: "Temple Area", lat: 23.84990, lng: 72.12620 }
        ]
    }
    ,

    // ===== Red Fort (Fort) =====
    {
        siteId: "red-fort",
        name: "Red Fort",
        category: "fort",
        description:
            "The Red Fort, located in the heart of Delhi, India, is an iconic symbol of Mughal power, architectural brilliance, and India’s rich historical heritage. Constructed in the mid-17th century by Emperor Shah Jahan, the fort served as the main residence of Mughal emperors for over 200 years and as the political center of the empire. Built primarily with red sandstone, its massive walls stretch over 2 kilometers and enclose a complex of elegant palaces, halls, mosques, gardens, and defensive structures. Notable structures within the fort include the Lahore Gate, the Diwan-i-Aam (Hall of Public Audience), and Diwan-i-Khas (Hall of Private Audience), each exemplifying the harmonious blend of Persian, Timurid, and Indian architectural styles. The Moti Masjid (Pearl Mosque) within the complex showcases exquisite white marble craftsmanship, highlighting the Mughal attention to aesthetic detail. The Red Fort also holds immense cultural significance, serving as the site for India’s Independence Day celebrations and as a repository of centuries of Mughal art, architecture, and statecraft. Its imposing fortifications, symmetrical layouts, and ornamental detailing symbolize both the grandeur and strategic acumen of the Mughal rulers. The fort’s UNESCO World Heritage status underscores its global historical importance, attracting millions of visitors annually who come to admire its monumental scale, intricate artistry, and historical narratives. Surrounded by bustling markets and the Yamuna River, the Red Fort remains a living testament to India’s imperial past, offering insight into the political, cultural, and social life of the Mughal era while continuing to inspire awe and reverence among historians, architects, and travelers from around the world.",
        era: "17th century",
        dynasty: "Mughal",
        architectureStyle: "Mughal Architecture",
        location: {
            state: "Delhi",
            city: "Delhi",
            coordinates: { lat: 28.6562, lng: 77.2410 }
        },
        imageUrl: "https://images.pexels.com/photos/6776755/pexels-photo-6776755.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
        model3DUrl: "/3d/red-fort.glb",
        filters: {
            historicalSignificance:
                "Constructed by Emperor Shah Jahan as the main residence of the Mughal emperors, the Red Fort served as the political and ceremonial center of the Mughal empire for over two centuries.",
            architectureDetails:
                "The fort features massive red sandstone walls, Lahore Gate, Diwan-i-Aam, Diwan-i-Khas, Moti Masjid, and a blend of Persian, Timurid, and Indian architectural elements, reflecting Mughal grandeur and aesthetic mastery.",
            culturalSignificance:
                "Red Fort is a symbol of India’s sovereignty, hosting Independence Day celebrations annually; it embodies Mughal cultural, artistic, and political heritage, attracting historians, tourists, and architects.",
            specialFacts: [
                "Declared a UNESCO World Heritage Site in 2007",
                "Lahore Gate serves as the main ceremonial entrance",
                "Includes palaces, mosques, gardens, and audience halls within its walls",
                "Reflects the Mughal emphasis on symmetry, aesthetics, and strategic fortification",
                "Located along the banks of the Yamuna River"
            ]
        },
        spots: [
            { name: "Lahore Gate", lat: 28.65622, lng: 77.24105 },
            { name: "Diwan-i-Aam", lat: 28.65640, lng: 77.24125 },
            { name: "Diwan-i-Khas", lat: 28.65660, lng: 77.24140 },
            { name: "Moti Masjid", lat: 28.65680, lng: 77.24110 }
        ]
    }
    ,
    {
        siteId: "thirunandikkara-cave-temple",
        name: "Thirunandikkara Cave Temple",
        category: "temple",
        description:
            "Thirunandikkara Cave Temple, located in Kanyakumari District, Kerala, is a remarkable example of early Dravidian rock-cut architecture and a significant cultural and religious site dedicated to Lord Shiva. Dating back to the 8th century during the Chera Dynasty, the temple is carved directly into a rocky hill, reflecting the ingenuity and craftsmanship of early South Indian artisans. The sanctum houses a Shiva lingam, while the walls and ceilings feature exquisite murals that depict mythological scenes, gods, and narratives from Hindu epics. These rare 8th-century murals are considered some of the finest examples of early Kerala mural art, showcasing vibrant colors, intricate detailing, and artistic precision. The temple not only serves as a place of worship but also as a repository of historical inscriptions and early artistic traditions, providing insight into the religious, cultural, and social practices of the period. Visitors can explore the small rock-cut cave, admire the artistry of the murals, and experience the serene ambiance that blends spirituality with architectural beauty. The temple is an important destination during festivals like Maha Shivaratri, when special rituals and abhishekams are performed. Its preservation offers a window into Kerala’s early architectural evolution, combining functional design, religious significance, and artistic excellence. Today, Thirunandikkara Cave Temple continues to attract devotees, historians, and art enthusiasts, offering both spiritual solace and a glimpse into the rich heritage of South Indian temple architecture.",
        era: "8th century",
        dynasty: "Chera Dynasty",
        architectureStyle: "Dravidian rock-cut",
        location: {
            state: "Kerala",
            city: "Kanyakumari District",
            coordinates: { lat: 8.2300, lng: 77.1300 }
        },
        imageUrl: "/images/Thirunandikkara-Cave-Temple.jpg",
        model3DUrl: "/3d/thirunandikkara-cave-temple.glb",
        filters: {
            festivals: ["Maha Shivaratri"],
            rituals: ["Daily puja", "Special abhishekam during festivals"],
            timings: { open: "06:00", close: "18:00" },
            culturalSignificance:
                "The temple is a landmark of Kerala’s mural art and early rock-cut temple architecture, reflecting religious, artistic, and cultural heritage.",
            historicalSignificance:
                "Constructed during the Chera Dynasty, it preserves ancient rock-cut architecture, rare 8th-century murals, and historical inscriptions.",
            specialFacts: [
                "Famous for rare 8th-century murals",
                "Small rock-cut cave temple with Shiva lingam inside",
                "Reflects early Dravidian rock-cut architectural techniques",
                "Important pilgrimage site in Kanyakumari District"
            ]
        },
        spots: [
            { name: "Main Sanctum", lat: 8.2301, lng: 77.1301 },
            { name: "Murals Wall", lat: 8.2300, lng: 77.1302 },
            { name: "Rock-cut Entrance", lat: 8.2299, lng: 77.1299 }
        ]
    }
    ,
    {
        siteId: "baijnath-temple",
        name: "Baijnath Temple",
        category: "temple",
        description:
            "Baijnath Temple, situated in Bageshwar, Uttarakhand, is a remarkable 12th-century temple dedicated to Lord Shiva and built by the Katyuri dynasty. This temple exemplifies the Himalayan variant of Nagara architectural style, characterized by a curvilinear shikhara, intricately carved stone walls, and a harmonious integration with the surrounding mountainous landscape. Constructed on the banks of the Gomti River, the temple not only serves as a significant religious site for devotees but also stands as a testament to the craftsmanship and architectural prowess of the Katyuri rulers. The sanctum houses the Shiva lingam, while the temple complex includes a prominent Nandi statue, courtyards, and intricately decorated pillars featuring mythological carvings, floral motifs, and sculpted panels depicting scenes from Hindu epics. Baijnath Temple plays a vital role in the cultural and religious life of Uttarakhand, drawing thousands of pilgrims especially during Mahashivratri and the month of Shravan when elaborate rituals and celebrations take place. The temple’s historical significance lies in its status as one of the few surviving structures from the Katyuri era, offering insights into 12th-century temple architecture, religious practices, and regional artistic traditions. Visitors can admire the meticulous stone carvings, experience the spiritual ambiance, and appreciate how the temple blends devotion, art, and landscape. Its enduring presence highlights the Katyuri dynasty’s devotion to Shiva, their architectural vision, and the continuity of cultural traditions in the Himalayan region, making Baijnath Temple a vital heritage site for both devotees and historians.",
        era: "12th century",
        dynasty: "Katyuri Dynasty",
        architectureStyle: "Nagara style (Himalayan variant)",
        location: {
            state: "Uttarakhand",
            city: "Bageshwar",
            coordinates: { lat: 29.8869, lng: 79.7676 }
        },
        imageUrl: "/images/baijnath.webp",
        model3DUrl: "/3d/baijnath-temple.glb",
        filters: {
            festivals: ["Mahashivratri", "Shravan Month Celebrations"],
            rituals: ["Daily Aarti", "Pradosh Puja"],
            timings: { open: "05:00", close: "20:00" },
            culturalSignificance:
                "Baijnath Temple is a major Shiva pilgrimage site in Uttarakhand, hosting religious celebrations, attracting devotees from nearby regions, and preserving local spiritual traditions.",
            historicalSignificance:
                "Constructed by the Katyuri kings in the 12th century, it exemplifies Himalayan Nagara architecture and stands as one of the few surviving Katyuri-era temples in the region.",
            specialFacts: [
                "Temple carved from stone with intricate sculptures",
                "Located on the banks of Gomti River",
                "Prominent Nandi statue in front of the sanctum",
                "Houses detailed carvings depicting Hindu mythology",
                "One of the few surviving Katyuri-era temples in Uttarakhand"
            ]
        },
        spots: [
            { name: "Main Sanctum", lat: 29.8870, lng: 79.7677 },
            { name: "Nandi Statue Area", lat: 29.8868, lng: 79.7675 },
            { name: "Temple Courtyard", lat: 29.8869, lng: 79.7676 }
        ]
    }
    ,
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
        description:
            "The National Museum in New Delhi is one of India’s largest and most comprehensive museums, showcasing the country’s rich cultural and historical legacy spanning over 5,000 years. Established in 1949, the museum houses an extensive collection of artifacts ranging from pre-historic relics, Indus Valley Civilization items, and Mauryan and Mughal-era art, to colonial period exhibits and contemporary Indian artworks. The sprawling complex features multiple galleries, including sculpture, textile, miniature painting, decorative arts, and manuscripts, allowing visitors to explore the evolution of Indian art, craftsmanship, and heritage. The museum building itself is a blend of colonial and modern architectural styles, with spacious halls, high ceilings, and carefully curated displays that enhance the visitor experience. Each gallery narrates a unique story, from intricately carved sculptures to delicate textiles and rare manuscripts, providing insight into the religious, social, and artistic traditions of India across centuries. The National Museum serves as a vital educational and cultural center, hosting special exhibitions, workshops, and research programs, and attracting students, scholars, historians, and tourists from around the world. It preserves India’s tangible and intangible heritage while fostering appreciation for its diverse cultural roots. Visitors can explore galleries at their own pace, engage with thematic exhibits, and immerse themselves in India’s historical tapestry, making the National Museum a cornerstone of heritage preservation and a window into the country’s artistic and cultural excellence.",
        era: "20th century",
        dynasty: "Modern",
        architectureStyle: "Colonial and Modern",
        location: {
            state: "Delhi",
            city: "New Delhi",
            coordinates: { lat: 28.6126, lng: 77.2197 }
        },
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4d/India_national_museum_01.jpg?download",
        model3DUrl: "/3d/national-museum-delhi.glb",
        filters: {
            historicalSignificance:
                "Houses rare artifacts from pre-historic era, Indus Valley Civilization, Mughal and colonial periods, offering a comprehensive overview of Indian history.",
            architectureDetails:
                "Large, sprawling museum complex with multiple galleries, combining modern and colonial design for an organized and immersive visitor experience.",
            culturalSignificance:
                "Preserves India’s rich heritage and serves as an important educational, research, and tourist destination, fostering cultural awareness and appreciation.",
            specialFacts: [
                "Founded in 1949",
                "Contains over 200,000 works of art, including sculptures, manuscripts, and textiles",
                "Hosts temporary and permanent exhibitions on Indian art and culture"
            ]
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
