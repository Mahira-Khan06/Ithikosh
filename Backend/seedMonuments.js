// backend/seedMonuments.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Monument from "./models/monuments.js";

dotenv.config();

const monuments = [
  // ===== Qutub Minar (existing detailed) =====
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
        content: `The history of Qutub Minar begins in 1193 AD when Qutb-ud-din Aibak started its construction. 
It symbolizes Muslim rule in Northern India. Each level is decorated with inscriptions of Quranic verses and elaborate calligraphy. 
This minaret has been a witness to centuries of Delhi’s history, attracting millions of visitors annually.`
      },
      {
        title: "Architectural Highlights of Qutub Minar",
        category: "Architecture",
        tags: ["architecture", "red sandstone", "marble", "design"],
        author: "Aithihasik Team",
        content: `Qutub Minar is made of red sandstone and marble. 
The five storeys have decreasing diameters from the base (~14.3m) to the top (~2.7m). 
Fluted cylindrical shafts, balconies with stalactite ornamentation, and lotus borders highlight Indo-Islamic design. 
The surrounding complex also includes Alai Darwaza, the Iron Pillar, and Quwwat-ul-Islam Mosque.`
      },
      {
        title: "Cultural Importance of Qutub Minar",
        category: "Cultural Significance",
        tags: ["culture", "UNESCO", "tourism", "Delhi heritage"],
        author: "Aithihasik Team",
        content: `Beyond its architectural glory, Qutub Minar plays a cultural role as a symbol of Delhi’s heritage. 
It attracts artists, historians, and tourists from around the world, serving as a venue for festivals like Qutub Festival (a cultural event with music and dance). 
Its preservation reflects India's effort to balance cultural pride with modern identity.`
      },
      {
        title: "Tourist Guide: Visiting Qutub Minar",
        category: "Travel & Tourism",
        tags: ["travel", "guide", "Delhi tourism", "tips"],
        author: "Travel Desk",
        content: `Timings: 7 AM to 5 PM daily. 
Entry Fee: Rs. 40 (Indians), Rs. 600 (Foreigners). 
Best Time: Winter months; mornings or evenings for photography. 
Nearby Attractions: Mehrauli Archaeological Park, Alai Minar, Iron Pillar. 
Tips: Wear comfortable shoes; guided tours recommended for historical depth.`
      },
      {
        title: "Preservation Efforts & UNESCO Recognition",
        category: "Preservation",
        tags: ["preservation", "UNESCO", "ASI", "restoration"],
        author: "Heritage Conservation Unit",
        content: `Qutub Minar was declared a UNESCO World Heritage Site in 1993. 
The Archaeological Survey of India (ASI) ensures regular maintenance, including sandstone cleaning and structural monitoring. 
Digital documentation projects (like 3D scanning) are underway to safeguard the monument for future generations. 
This recognition also brings international attention to India's preservation practices.`
      }
    ],
    spots: [
      {
        name: "Qutub Minar Main Tower",
        lat: 28.524504,
        lng: 77.185575,
        description: {
          en: "You are standing near the Qutub Minar, built in 1193 AD by Qutb-ud-din Aibak. This five-storey tower features intricate carvings and inscriptions. On your left is the Iron Pillar, and on your right is the Quwwat-ul-Islam Mosque. The surrounding garden is perfect for a leisurely walk.",
          hi: "आप क़ुतुब मीनार के पास खड़े हैं, जो 1193 ईस्वी में कुतुब-उद-दीन ऐबक द्वारा बनाया गया था। यह पाँच मंजिलों वाली मीनार सुंदर नक्काशी और शिलालेखों से सुसज्जित है। आपके बाएँ लोहे का स्तंभ है और दाएँ कुव्वत-उल-इस्लाम मस्जिद। आसपास का बगीचा घूमने के लिए आदर्श है।"
        }
      },
      {
        name: "Iron Pillar",
        lat: 28.524695,
        lng: 77.185057,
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
      }
    ]
  },

  // ===== Lodhi Garden (detailed) =====
  {
    siteId: "lodhi-garden",
    name: "Lodhi Garden",
    description: "Lodhi Garden in Delhi is a city park housing tombs of Sayyid and Lodi rulers, with greenery and historical structures from the 15th century.",
    era: "15th century",
    dynasty: "Lodhi Dynasty",
    architectureStyle: "Indo-Islamic",
    location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.5933, lng: 77.2197 } },
    imageUrl: "/images/LodhiGarden.jpg",
    model3DUrl: "/3d/lodhi-garden.glb",
    featuredBlogs: ["Exploring Lodhi Garden", "Flora & Fauna of Lodhi Garden"],
    blogs: [
      {
        title: "Exploring Lodhi Garden",
        category: "Travel & Leisure",
        tags: ["garden", "Delhi", "history"],
        author: "Travel Desk",
        content: `Lodhi Garden is a serene escape in Delhi, featuring tombs of Muhammad Shah, Sikandar Lodi, and architectural elements dating to the 15th century. Ideal for walking, photography, and historical exploration.`
      },
      {
        title: "Flora & Fauna of Lodhi Garden",
        category: "Nature",
        tags: ["nature", "Delhi", "parks"],
        author: "Nature Enthusiast",
        content: `The garden features beautiful landscaping, exotic and native plants, water bodies, and migratory birds. It's a popular spot for morning walkers and photographers.`
      }
    ],
    spots: [
      {
        name: "Sikandar Lodi Tomb",
        lat: 28.5929,
        lng: 77.2193,
        description: {
          en: "You are at Sikandar Lodi's tomb, surrounded by lush gardens and historical inscriptions.",
          hi: "आप सिकंदर लोदी के मकबरे पर हैं, जो हरे-भरे बगीचों और ऐतिहासिक शिलालेखों से घिरा है।"
        }
      },
      {
        name: "Shisha Gumbad",
        lat: 28.5931,
        lng: 77.2201,
        description: {
          en: "Shisha Gumbad is a tomb with striking glazed tiles and historical architecture.",
          hi: "शीशा गुम्बद एक मकबरा है जिसमें सुंदर कांच की सजावट और ऐतिहासिक वास्तुकला है।"
        }
      }
    ]
  },

  // ===== Humayun's Tomb (detailed) =====
  {
    siteId: "humayun-tomb",
    name: "Humayun's Tomb",
    description: "Humayun's Tomb in Delhi, a UNESCO World Heritage Site, is the first garden-tomb in India and an architectural precursor to the Taj Mahal.",
    era: "16th century",
    dynasty: "Mughal Dynasty",
    architectureStyle: "Mughal",
    location: { state: "Delhi", city: "Delhi", coordinates: { lat: 28.5933, lng: 77.2507 } },
    imageUrl: "/images/HumayunTomb.jpg",
    model3DUrl: "/3d/humayun-tomb.glb",
    featuredBlogs: ["Humayun's Tomb: Mughal Architecture", "History & Legacy of Humayun's Tomb"],
    blogs: [
      {
        title: "Humayun's Tomb: Mughal Architecture",
        category: "Architecture",
        tags: ["mughal", "Delhi", "garden tomb"],
        author: "Aithihasik Team",
        content: "Humayun's Tomb showcases Mughal architecture, with its large garden layout, symmetrical structures, and double-domed mausoleum."
      },
      {
        title: "History & Legacy of Humayun's Tomb",
        category: "Historical Significance",
        tags: ["history", "Mughal dynasty", "UNESCO"],
        author: "History Desk",
        content: "Commissioned by Humayun's widow in 1569, the tomb influenced later Mughal monuments including the Taj Mahal."
      }
    ],
    spots: [
      {
        name: "Main Mausoleum",
        lat: 28.5934,
        lng: 77.2508,
        description: {
          en: "You are at the main tomb chamber of Humayun, surrounded by gardens.",
          hi: "आप हुमायूँ के मुख्य मकबरे के पास हैं, जो बगीचों से घिरा हुआ है।"
        }
      },
      {
        name: "Nila Gumbad",
        lat: 28.5931,
        lng: 77.2510,
        description: {
          en: "You are near Nila Gumbad, known for its blue dome and historical significance.",
          hi: "आप नीला गुम्बद के पास हैं, जो अपने नीले गुंबद और ऐतिहासिक महत्व के लिए प्रसिद्ध है।"
        }
      }
    ]
  },

  // ===== Sun Temple, Konark (detailed) =====
  {
    siteId: "sun-temple-konark",
    name: "Sun Temple, Konark",
    description: "The 13th-century Sun Temple at Konark, Odisha, designed as a colossal chariot of the Sun God, is a UNESCO World Heritage Site.",
    era: "13th century",
    dynasty: "Eastern Ganga Dynasty",
    architectureStyle: "Kalinga",
    location: { state: "Odisha", city: "Konark", coordinates: { lat: 19.8876, lng: 86.0945 } },
    imageUrl: "/images/SunTempleKonark.jpg",
    model3DUrl: "/3d/sun-temple-konark.glb",
    featuredBlogs: ["Sun Temple Konark: Architectural Marvel", "Cultural Significance of Sun Temple"],
    blogs: [
      {
        title: "Sun Temple Konark: Architectural Marvel",
        category: "Architecture",
        tags: ["temple", "Odisha", "Kalinga architecture"],
        author: "Aithihasik Team",
        content: "The Sun Temple is carved as a chariot of the Sun God, with 24 wheels and seven horses in stone, showcasing intricate craftsmanship."
      },
      {
        title: "Cultural Significance of Sun Temple",
        category: "Cultural Significance",
        tags: ["culture", "UNESCO", "heritage"],
        author: "History Desk",
        content: "Sun Temple is central to festivals like the Chandrabhaga Mela and is an important pilgrimage and tourist site."
      }
    ],
    spots: [
      {
        name: "Main Chariot Structure",
        lat: 19.8877,
        lng: 86.0946,
        description: {
          en: "You are at the main chariot-shaped structure of the Sun Temple, with intricate carvings and Sun motifs.",
          hi: "आप सूर्य मंदिर के मुख्य रथ आकार संरचना के पास हैं, जिसमें जटिल नक्काशी और सूर्य प्रतीक हैं।"
        }
      },
      {
        name: "Natya Mandapa",
        lat: 19.8875,
        lng: 86.0947,
        description: {
          en: "You are at Natya Mandapa, the dance hall with exquisite stone carvings.",
          hi: "आप नाट्य मंडप के पास हैं, जिसमें शानदार पत्थर की नक्काशी है।"
        }
      }
    ]
  },

  // ===== Badrinath Temple (detailed) =====
  {
    siteId: "badrinath-temple",
    name: "Badrinath Temple",
    description: "One of the Char Dham pilgrimage sites in Uttarakhand, dedicated to Lord Vishnu, located along the Alaknanda River.",
    era: "9th century (rebuilt later)",
    dynasty: "Adi Shankaracharya (established)",
    architectureStyle: "Himalayan Architecture",
    location: { state: "Uttarakhand", city: "Badrinath", coordinates: { lat: 30.7433, lng: 79.4930 } },
    imageUrl: "/images/BadrinathTemple.jpg",
    model3DUrl: "/3d/badrinath-temple.glb",
    featuredBlogs: ["Badrinath Temple: Spiritual Journey", "Pilgrimage & Rituals at Badrinath"],
    blogs: [
      {
        title: "Badrinath Temple: Spiritual Journey",
        category: "Religion",
        tags: ["temple", "Hinduism", "pilgrimage"],
        author: "Spiritual Desk",
        content: "Badrinath Temple is dedicated to Lord Vishnu and is visited by thousands of pilgrims during the Char Dham Yatra."
      },
      {
        title: "Pilgrimage & Rituals at Badrinath",
        category: "Culture",
        tags: ["rituals", "pilgrimage", "Uttarakhand"],
        author: "Travel Desk",
        content: "Daily rituals include Abhishekam, Aarti, and Prasad distribution. The temple opens in April and closes in November due to harsh winters."
      }
    ],
    spots: [
      {
        name: "Main Sanctum",
        lat: 30.7434,
        lng: 79.4931,
        description: {
          en: "You are at the main sanctum of Badrinath Temple, housing the deity Lord Vishnu in a colorful shrine.",
          hi: "आप बद्रीनाथ मंदिर के मुख्य गर्भगृह के पास हैं, जिसमें भगवान विष्णु की रंगीन मूर्ति स्थापित है।"
        }
      },
      {
        name: "Tapt Kund",
        lat: 30.7430,
        lng: 79.4928,
        description: {
          en: "You are at Tapt Kund, the holy hot water spring where pilgrims take ritual baths.",
          hi: "आप तप्त कुंड के पास हैं, जहाँ तीर्थयात्री धार्मिक स्नान करते हैं।"
        }
      }
    ]
  },

  // ===== Kamakhya Temple (detailed) =====
  {
    siteId: "kamakhya-temple",
    name: "Kamakhya Temple",
    description: "A revered Shakti Peetha temple in Guwahati, Assam, dedicated to Goddess Kamakhya, known for its unique rituals.",
    era: "8th century (rebuilt in 17th century)",
    dynasty: "Ahom Kingdom",
    architectureStyle: "Nilachal type (Assamese)",
    location: { state: "Assam", city: "Guwahati", coordinates: { lat: 26.1666, lng: 91.7066 } },
    imageUrl: "/images/KamakhyaTemple.jpg",
    model3DUrl: "/3d/kamakhya-temple.glb",
    featuredBlogs: ["Kamakhya Temple: Mystical Significance", "Rituals & Festivals at Kamakhya"],
    blogs: [
      {
        title: "Kamakhya Temple: Mystical Significance",
        category: "Religion",
        tags: ["temple", "Shakti", "Assam"],
        author: "Spiritual Desk",
        content: "Kamakhya Temple is one of the most important Shakti Peethas and holds mystical significance in Tantric traditions."
      },
      {
        title: "Rituals & Festivals at Kamakhya",
        category: "Culture",
        tags: ["rituals", "festivals", "Assam"],
        author: "Travel Desk",
        content: "Major festivals include Ambubachi Mela, attracting pilgrims from all over India. Daily rituals are performed by priests in traditional attire."
      }
    ],
    spots: [
      {
        name: "Main Sanctum",
        lat: 26.1667,
        lng: 91.7067,
        description: {
          en: "You are at the main sanctum of Kamakhya Temple, where the goddess is worshipped.",
          hi: "आप कामाख्या मंदिर के मुख्य गर्भगृह के पास हैं, जहाँ देवी की पूजा होती है।"
        }
      },
      {
        name: "Nilachal Hills Viewpoint",
        lat: 26.1670,
        lng: 91.7070,
        description: {
          en: "You are at the viewpoint of Nilachal Hills, offering panoramic views around the temple.",
          hi: "आप नीलाचल हिल्स के दृश्य बिंदु पर हैं, जो मंदिर के आसपास का मनोरम दृश्य प्रदान करता है।"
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
