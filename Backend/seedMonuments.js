import mongoose from "mongoose";
import dotenv from "dotenv";
import Monument from "./models/monuments.js";

dotenv.config();

const monuments = [
    {
        siteId: "qutub-minar",
        name: "Qutub Minar",
        description: "Qutub Minar is Delhi's iconic minaret and a UNESCO World Heritage Site, a masterpiece of Indo-Islamic architecture. Standing at 73 meters, it is divided into five storeys, each intricately carved with verses and motifs. Construction began in the 12th century under Qutb-ud-din Aibak and was completed by Firuz Shah Tughlaq.",
        era: "12th century",
        dynasty: "Delhi Sultanate",
        architectureStyle: "Indo-Islamic",
        location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.5245, lng: 77.1855 } },
        imageUrl: "/images/QutubMinar.jpg",
        model3DUrl: "/3d/qutub-minar.glb",
        featuredBlogs: [
            "Qutub Minar: History & Significance",
            "Architectural Highlights of Qutub Minar",
            "Cultural Importance of Qutub Minar",
            "Tourist Guide: Visiting Qutub Minar",
            "Preservation Efforts & UNESCO Recognition"
        ],
        blogs: [
            {
                title: "Qutub Minar: History & Significance",
                category: "Historical Significance",
                tags: ["history", "Delhi Sultanate", "UNESCO", "monuments"],
                author: "Aithihasik Team",
                content: `
The history of Qutub Minar begins in 1193 AD when Qutb-ud-din Aibak started its construction. 
It symbolizes Muslim rule in Northern India. Each level is decorated with inscriptions of Quranic verses and elaborate calligraphy. 
This minaret has been a witness to centuries of Delhi’s history, attracting millions of visitors annually.
                `
            },
            {
                title: "Architectural Highlights of Qutub Minar",
                category: "Architecture",
                tags: ["architecture", "red sandstone", "marble", "design"],
                author: "Aithihasik Team",
                content: `
Qutub Minar is made of red sandstone and marble. 
The five storeys have decreasing diameters from the base (~14.3m) to the top (~2.7m). 
Fluted cylindrical shafts, balconies with stalactite ornamentation, and lotus borders highlight Indo-Islamic design. 
The surrounding complex also includes Alai Darwaza, the Iron Pillar, and Quwwat-ul-Islam Mosque.
                `
            },
            {
                title: "Cultural Importance of Qutub Minar",
                category: "Cultural Significance",
                tags: ["culture", "UNESCO", "tourism", "Delhi heritage"],
                author: "Aithihasik Team",
                content: `
Beyond its architectural glory, Qutub Minar plays a cultural role as a symbol of Delhi’s heritage. 
It attracts artists, historians, and tourists from around the world, serving as a venue for festivals like Qutub Festival (a cultural event with music and dance). 
Its preservation reflects India's effort to balance cultural pride with modern identity.
                `
            },
            {
                title: "Tourist Guide: Visiting Qutub Minar",
                category: "Travel & Tourism",
                tags: ["travel", "guide", "Delhi tourism", "tips"],
                author: "Travel Desk",
                content: `
Timings: 7 AM to 5 PM daily. 
Entry Fee: Rs. 40 (Indians), Rs. 600 (Foreigners). 
Best Time: Winter months; mornings or evenings for photography. 
Nearby Attractions: Mehrauli Archaeological Park, Alai Minar, Iron Pillar. 
Tips: Wear comfortable shoes; guided tours recommended for historical depth.
                `
            },
            {
                title: "Preservation Efforts & UNESCO Recognition",
                category: "Preservation",
                tags: ["preservation", "UNESCO", "ASI", "restoration"],
                author: "Heritage Conservation Unit",
                content: `
Qutub Minar was declared a UNESCO World Heritage Site in 1993. 
The Archaeological Survey of India (ASI) ensures regular maintenance, including sandstone cleaning and structural monitoring. 
Digital documentation projects (like 3D scanning) are underway to safeguard the monument for future generations. 
This recognition also brings international attention to India's preservation practices.
                `
            }
        ],
        spots: [
            {
                name: "Qutub Minar Main Tower",
                lat: 28.525227,
                lng: 77.186554,
                description: {
                    en: "You are standing near the Qutub Minar, built in 1193 AD by Qutb-ud-din Aibak. This five-storey tower features intricate carvings and inscriptions. On your left is the Iron Pillar, and on your right is the Quwwat-ul-Islam Mosque. The surrounding garden is perfect for a leisurely walk.",
                    hi: "आप क़ुतुब मीनार के पास खड़े हैं, जो 1193 ईस्वी में कुतुब-उद-दीन ऐबक द्वारा बनाया गया था। यह पाँच मंजिलों वाली मीनार सुंदर नक्काशी और शिलालेखों से सुसज्जित है। आपके बाएँ लोहे का स्तंभ है और दाएँ कुव्वत-उल-इस्लाम मस्जिद। आसपास का बगीचा घूमने के लिए आदर्श है।"
                }
            },
            {
                name: "Iron Pillar",
                lat: 28.524765 ,
                lng: 77.184992,
                description: {
                    en: "You are near the famous Iron Pillar, known for its rust-resistant composition dating back to the Gupta period. Notice its precise craftsmanship and historical significance.",
                    hi: "आप लोहे के प्रसिद्ध स्तंभ के पास हैं, जो गुप्त काल (~4वीं सदी) का जंग-रहित धातु स्तंभ है। इसके शानदार निर्माण और ऐतिहासिक महत्व को ध्यान से देखें।"
                }
            },
            {
                name: "Quwwat-ul-Islam Mosque",
                lat: 28.524169,
                lng: 77.185833,
                description: {
                    en: "You are at Quwwat-ul-Islam Mosque, the first mosque built in Delhi after the Islamic conquest. Observe the blend of Hindu and Islamic architecture, visible in the intricately carved pillars.",
                    hi: "आप कुव्वत-उल-इस्लाम मस्जिद के पास हैं, जो इस्लामी विजय के बाद दिल्ली में बनाई गई पहली मस्जिद है। हिंदू और इस्लामी वास्तुकला का मिश्रण यहाँ के नक्काशीदार स्तंभों में दिखाई देता है।"
                }
            },
            {
                name: "Alai Darwaza",
                lat: 28.525227,
                lng: 77.186554,
                description: {
                    en: "You are standing in front of Alai Darwaza, an impressive gateway built by Alauddin Khilji in 1311. Its arches showcase refined Islamic architecture, perfect for photography.",
                    hi: "आप अलै दरवाज़ा के सामने खड़े हैं, जो 1311 में अलाउद्दीन खिलजी द्वारा बनवाया गया था। इसके चापदार दरवाज़े इस्लामी वास्तुकला का उत्कृष्ट उदाहरण हैं।"
                }
            },
            {
                name: "Alai Minar (unfinished)",
                lat: 28.523889,
                lng: 77.185278,
                description: {
                    en: "You are at the unfinished Alai Minar, an ambitious project by Alauddin Khilji intended to surpass Qutub Minar. Notice the massive base which gives a sense of the planned height.",
                    hi: "आप अधूरी अलै मीनार के पास हैं, जिसे अलाउद्दीन खिलजी ने क़ुतुब मीनार से भी ऊँची बनाने का प्रयास किया था। इसके विशाल आधार से इसकी योजना की गई ऊँचाई का अंदाज़ा मिलता है।"
                }
            },
            {
                name: "Iron Pillar Surrounding Area",
                lat: 28.524600,
                lng: 77.185400,
                description: {
                    en: "You are walking around the Iron Pillar. The pillar is famous for resisting corrosion for over a thousand years. Look around to spot inscriptions and ancient stonework.",
                    hi: "आप लोहे के स्तंभ के आसपास घूम रहे हैं। यह स्तंभ हजारों वर्षों से जंग-रहित है। आसपास की नक्काशी और प्राचीन पत्थरों को देखें।"
                }
            },
            {
                name: "Mehrauli Archaeological Park Entrance",
                lat: 28.525833,
                lng: 77.186667,
                description: {
                    en: "You are near the entrance to Mehrauli Archaeological Park, which houses several ancient monuments and ruins dating back centuries. Consider exploring the pathways for historical insights.",
                    hi: "आप मेहरौली पुरातात्त्विक पार्क के प्रवेश द्वार के पास हैं, जहाँ कई प्राचीन स्मारक और खंडहर सैकड़ों वर्षों पुराने हैं। ऐतिहासिक जानकारी के लिए रास्तों का अन्वेषण करें।"
                }
            }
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
