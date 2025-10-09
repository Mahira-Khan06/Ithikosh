// seedBlogs.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Blog from "./models/Blog.js";

dotenv.config();

const blogs = [
  // Humayun Tomb
  {
    siteId: "humayun-tomb",
    heroImage: "https://images.pexels.com/photos/8449715/pexels-photo-8449715.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Mughal", "Architecture", "Delhi"],
    title: "Exploring the Magnificence of Humayun's Tomb",
    summary: "Discover the beauty and history of Humayun's Tomb in Delhi.",
    author: "Anshul Saxena",
    date: "2025-09-26",
    readTime: "7 min read",
    sections: [
      {
        title: "Introduction",
        text: `Humayun's Tomb, located in Delhi, India, stands as a magnificent symbol of Mughal architecture and is considered one of the most remarkable historical monuments of the Indian subcontinent. Commissioned in 1569-70 by Empress Bega Begum, the widow of the Mughal Emperor Humayun, this grand mausoleum was designed by the Persian architect Mirak Mirza Ghiyas. As the first garden-tomb on the Indian subcontinent, it set a precedent for later Mughal structures, including the world-renowned Taj Mahal. The tomb is enveloped within a vast Charbagh garden, meticulously divided into four quadrants by raised pathways and water channels, creating a harmonious sense of symmetry and tranquility. Constructed primarily from red sandstone with striking white marble inlays, Humayun's Tomb exudes both grandeur and elegance. The central dome rises impressively, surrounded by smaller chhatris (domed kiosks), while intricately carved arches, balconies, and latticework demonstrate the exceptional craftsmanship of the Mughal era. Visitors approaching the tomb are greeted by a monumental gateway that prepares them for the splendor within. Beyond its architectural brilliance, the site holds deep historical and cultural significance as a mausoleum that reflects the synthesis of Persian and Indian design elements. Today, Humayun's Tomb attracts scholars, tourists, and art enthusiasts from across the globe, offering insight into Mughal aesthetics, funerary traditions, and the empire’s enduring legacy. Its expansive gardens, serene environment, and iconic silhouette make it not only a heritage landmark but also a place of inspiration, contemplation, and admiration for generations of visitors. The tomb continues to be a symbol of Delhi's rich historical tapestry, illustrating the grandeur, vision, and artistic sophistication of the Mughal dynasty.`,
        image: "https://images.pexels.com/photos/6161328/pexels-photo-6161328.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260"
      },
      {
        title: "History",
        text: `Humayun's Tomb was commissioned by Empress Bega Begum, also known as Haji Begum, following the death of her husband, Emperor Humayun, in 1556. Humayun’s untimely death left the Mughal Empire under a period of instability, and Bega Begum sought to commemorate her husband’s legacy with a grand mausoleum. She traveled to Persia to bring skilled architects and artisans to ensure the tomb would reflect both Persian elegance and Indian craftsmanship. Completed in 1570, the tomb became the first garden-tomb in India, establishing a design paradigm that would influence later Mughal monuments, including the Taj Mahal. Humayun's Tomb is not just a resting place for the emperor; it became a dynastic necropolis, housing the graves of several other prominent Mughal rulers and their family members. Over the centuries, the tomb faced periods of neglect and damage, especially during the decline of the Mughal Empire and invasions that targeted Delhi’s monuments. Restoration efforts began during the British colonial period and have continued into modern times, preserving the structural integrity and artistic detail of the site. UNESCO recognized Humayun's Tomb as a World Heritage Site in 1993, acknowledging its historical significance, architectural innovation, and contribution to the evolution of Mughal funerary architecture. The tomb’s history is deeply intertwined with the political, cultural, and social transformations of Delhi, making it a vital link to understanding the grandeur and challenges of the Mughal era. Its story reflects not only the devotion of a grieving empress but also the emergence of a distinct Mughal architectural identity that continues to inspire architects and historians today.`,
        image: "https://images.pexels.com/photos/19199848/pexels-photo-19199848.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260"
      },
      {
        title: "Architecture",
        text: `Humayun's Tomb is an extraordinary example of Mughal architecture, blending Persian influences with local Indian craftsmanship to create a harmonious and monumental design. The tomb’s most striking feature is its central double-domed chamber, which houses Emperor Humayun's cenotaph, surrounded by several smaller domed chambers for other members of the royal family. The structure is elevated on a high platform and constructed primarily of red sandstone, with white marble accents that highlight the arches, balconies, and intricate geometric patterns. The use of symmetrical design is evident throughout the tomb and the surrounding Charbagh gardens, which are divided into four quadrants with raised walkways, water channels, and fountains, representing the Islamic concept of paradise. Delicate jali work (latticed screens) allows natural light to filter softly into the interiors, creating a serene atmosphere for reflection. The tomb’s exterior features ornate arches, minarets, and chhatris (small domed pavilions), enhancing the visual grandeur while emphasizing balance and proportion. Persian-style domes, floral motifs, and intricate carvings demonstrate the skilled craftsmanship of the artisans brought from Central Asia. The layout of Humayun's Tomb not only reflects religious symbolism and aesthetic sophistication but also serves as a prototype for future Mughal monuments, including the Taj Mahal. Today, the architectural brilliance of Humayun's Tomb continues to captivate visitors, offering a timeless glimpse into the grandeur, innovation, and artistic vision of the Mughal era.`,
        image: "https://images.pexels.com/photos/6160870/pexels-photo-6160870.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260"
      }
    ]
    ,
    quote: { text: "Architecture is the learned game, correct and magnificent, of forms assembled in the light.", author: "Le Corbusier" },
    gallery: [
      { src: "https://images.pexels.com/photos/24377023/pexels-photo-24377023.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", caption: "Main Dome" },
      { src: "https://images.pexels.com/photos/20304104/pexels-photo-20304104.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", caption: "Garden View" }
    ],
    authorInfo: { name: "Anshul Saxena", avatar: "https://images.pexels.com/photos/8554293/pexels-photo-8554293.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", bio: "MA History, Hansraj College." },
    related: [
      { title: "Safdarjung Tomb", summary: "Another Mughal-era tomb worth visiting.", image: "https://i.postimg.cc/brh2GcVs/2-Safdarjung-Fort-7-B011-C1-A558-4494-880-B-B175-D21118-C2.webp" },
      { title: "Red Fort", summary: "Explore the grandeur of Delhi's iconic Red Fort.", image: "https://images.pexels.com/photos/19693365/pexels-photo-19693365.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" }
    ]
  },
  {
    siteId: "sun-temple-konark",
    heroImage: "https://images.pexels.com/photos/6040175/pexels-photo-6040175.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Odisha", "Sun Temple", "UNESCO", "Kalinga Architecture", "Heritage"],
    title: "Marvels of Konark Sun Temple",
    summary: "Dive into the exquisite architectural brilliance, history, and cultural significance of the 13th-century Konark Sun Temple in Odisha, a UNESCO World Heritage Site and a symbol of India’s spiritual and artistic heritage.",
    author: "Anshul Saxena",
    date: "2025-09-25",
    readTime: "8 min read",
    sections: [
      {
        title: "Introduction",
        text: `Konark Sun Temple, located on the eastern coast of India in Odisha, is a monumental masterpiece built in the 13th century by King Narasimhadeva I of the Eastern Ganga dynasty. Dedicated to the Sun God, Surya, the temple is renowned for its intricate stone carvings, architectural precision, and symbolic representation of a gigantic chariot. Each of its 24 wheels and seven horses is sculpted with exceptional detail, depicting the Sun God’s daily journey across the sky. The temple not only embodies religious devotion but also reflects the peak of Kalinga architecture, blending spiritual symbolism with engineering brilliance. Recognized as a UNESCO World Heritage Site, Konark continues to inspire historians, architects, and travelers alike with its scale, artistry, and historical resonance.`,
        image: "https://images.pexels.com/photos/11404370/pexels-photo-11404370.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260"
      },
      {
        title: "Chariot Architecture",
        text: `The temple is designed as a colossal chariot, with twelve pairs of exquisitely carved stone wheels and seven horses pulling it. Each wheel serves both aesthetic and functional purposes, as they are believed to act as sundials. The walls, pillars, and spires are adorned with detailed carvings depicting deities, dancers, musicians, and daily life scenes from the 13th century, capturing the rich cultural and artistic milieu of the period. The main sanctum, originally housing the idol of the Sun God, was oriented to face the rising sun, symbolizing cosmic harmony and devotion. The temple’s layout, carvings, and alignment showcase not just religious reverence but also mathematical precision, advanced stone masonry, and architectural foresight. Despite partial ruin, the surviving structures continue to communicate the grandeur and vision of its creators.`,
        image: "https://i.postimg.cc/nzdyXkvS/ecfbb-img-20170206-172029207-hdr-2.webp?auto=compress&cs=tinysrgb&h=750&w=1260"
      },
      {
        title: "Cultural and Historical Significance",
        text: `Konark Sun Temple is more than an architectural marvel; it is a vibrant testament to the religious, cultural, and artistic history of Odisha. The temple was a major center for Sun worship and played a crucial role in the socio-religious life of the region. Its annual festivals, rituals, and performances of dance and music have been integral in preserving the traditional arts of Odisha. Despite facing centuries of natural decay and invasions, Konark remains a symbol of India’s heritage, attracting pilgrims, scholars, and tourists worldwide. The temple’s art, symbolism, and engineering ingenuity continue to inspire modern architects and historians, reinforcing its status as one of India’s most cherished historical landmarks.`,
        image: "https://i.postimg.cc/wjQg6Dbr/konark-sun-temple-at-sunrise-konark-temple-is-a-unesco-world-heritage-site-at-puri-odisha.webp?auto=compress&cs=tinysrgb&h=750&w=1260"
      }
    ],
    quote: { text: "Architecture is the frozen music of devotion and art.", author: "Unknown" },
    gallery: [
      { src: "https://images.pexels.com/photos/6040175/pexels-photo-6040175.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", caption: "Konark Sun Temple Main View" },
      { src: "https://images.pexels.com/photos/6040175/pexels-photo-6040175.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", caption: "Chariot Wheels Detail" },
      { src: "https://images.pexels.com/photos/6040175/pexels-photo-6040175.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260", caption: "Stone Carvings" }
    ],
    authorInfo: {
      name: "Anshul Saxena",
      avatar: "https://images.pexels.com/photos/8554293/pexels-photo-8554293.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
      bio: "Travel blogger & cultural explorer with a keen interest in Indian heritage sites."
    },
    related: [
      { title: "Jagannath Temple, Puri", summary: "Nearby temple and important pilgrimage site in Odisha.", image: "https://via.placeholder.com/80" },
      { title: "Sun Temple, Modhera", summary: "Another ancient Sun Temple highlighting Indian architectural brilliance.", image: "https://via.placeholder.com/80" }
    ]
  }
  ,
  // Jagannath Temple Blog 2
  {
    siteId: "jagannath-temple-puri",
    heroImage: "https://images.pexels.com/photos/33439495/pexels-photo-33439495.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Spirituality", "Festivals", "Odisha"],
    title: "Rath Yatra: The Grand Chariot Festival",
    summary: "Experience the grandeur and devotion during the annual Rath Yatra at Jagannath Temple.",
    author: "Ravi Mehta",
    date: "2025-09-21",
    readTime: "7 min read",
    sections: [
      { title: "Preparations for the Festival", text: "Months of planning go into constructing the giant chariots and organizing the event.", image: "https://via.placeholder.com/800x400?text=Rath+Preparation" },
      { title: "The Chariot Procession", text: "Devotees pull the massive chariots through the streets of Puri with fervent enthusiasm.", image: "https://via.placeholder.com/800x400?text=Rath+Procession" },
      { title: "Cultural Significance", text: "Rath Yatra symbolizes the journey of Lord Jagannath with his siblings, embodying devotion and unity.", image: "https://via.placeholder.com/800x400?text=Rath+Significance" }
    ],
    quote: { text: "Faith moves hearts and pulls chariots.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Rath+Yatra+1", caption: "Devotees Pulling Chariot" },
      { src: "https://via.placeholder.com/400x300?text=Rath+Yatra+2", caption: "Temple Decorations" }
    ],
    authorInfo: { name: "Ravi Mehta", avatar: "https://via.placeholder.com/100", bio: "Travel writer and festival enthusiast." },
    related: [
      { title: "Puri Jagannath Temple History", summary: "Learn more about its origins.", image: "https://via.placeholder.com/80" },
      { title: "Konark Sun Temple", summary: "Another UNESCO heritage site in Odisha.", image: "https://via.placeholder.com/80" }
    ]
  },
  {
    siteId: "jama-masjid-delhi",
    heroImage: "https://images.pexels.com/photos/3624566/pexels-photo-3624566.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Mosque", "Heritage"],
    title: "Jama Masjid: The Grandeur of Mughal Architecture",
    summary: "Discover the architectural brilliance and history of Delhi's iconic Jama Masjid.",
    author: "Sameer Khan",
    date: "2025-09-26",
    readTime: "6 min read",
    sections: [
      { title: "Historical Background", text: "Built by Emperor Shah Jahan between 1644-1656, Jama Masjid is one of India’s largest mosques, showcasing Mughal artistry.", image: "https://via.placeholder.com/800x400?text=Jama+Masjid+History" },
      { title: "Architectural Features", text: "The mosque features three domes, two tall minarets, and red sandstone with white marble inlays.", image: "https://via.placeholder.com/800x400?text=Jama+Masjid+Architecture" },
      { title: "Cultural Importance", text: "Jama Masjid is not only a place of worship but also a cultural landmark attracting tourists and pilgrims from across the world.", image: "https://via.placeholder.com/800x400?text=Cultural+Importance" }
    ],
    quote: { text: "A symbol of faith, devotion, and Mughal grandeur.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+1", caption: "Main Courtyard" },
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+2", caption: "Minarets View" }
    ],
    authorInfo: { name: "Sameer Khan", avatar: "https://via.placeholder.com/100", bio: "Architectural historian and travel writer." },
    related: [
      { title: "Red Fort", summary: "Historic Mughal fort nearby.", image: "https://via.placeholder.com/80" },
      { title: "Chandni Chowk", summary: "Historic market adjacent to Jama Masjid.", image: "https://via.placeholder.com/80" }
    ]
  },
  {
    siteId: "humayun-tomb",
    heroImage: "https://images.pexels.com/photos/33848349/pexels-photo-33848349.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Heritage", "Tourism", "Delhi"],
    title: "A Guide to Visiting Humayun's Tomb",
    summary: "Everything you need to know before visiting Humayun's Tomb.",
    author: "Ravi Kumar",
    date: "2025-09-20",
    readTime: "6 min read",
    sections: [
      { title: "Getting There", text: "Humayun's Tomb is accessible by metro and taxi.", image: "https://via.placeholder.com/800x400?text=Transport" },
      { title: "Best Time to Visit", text: "Early mornings or late afternoons are ideal for photography.", image: "https://via.placeholder.com/800x400?text=Visit+Time" }
    ],
    quote: { text: "History is a vast early warning system.", author: "Norman Cousins" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Humayun+Gallery+3", caption: "Entrance View" }
    ],
    authorInfo: { name: "Ravi Kumar", avatar: "https://via.placeholder.com/100", bio: "Culture and heritage writer." },
    related: [
      { title: "Qutub Minar", summary: "Famous UNESCO heritage site in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "A landmark war memorial.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Konark Sun Temple Blog 2
  {
    siteId: "sun-temple-konark",
    heroImage: "https://images.pexels.com/photos/1721747/pexels-photo-1721747.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Odisha", "History", "Heritage"],
    title: "The History Behind Konark Sun Temple",
    summary: "Learn about the legends, kings, and stories behind Konark Sun Temple.",
    author: "Ravi Kumar",
    date: "2025-09-24",
    readTime: "7 min read",
    sections: [
      { title: "Origins", text: "Constructed in the 13th century by King Narasimhadeva I of the Eastern Ganga dynasty...", image: "https://via.placeholder.com/800x400?text=Konark+History+1" },
      { title: "Legends", text: "The temple is associated with numerous myths and local folklore about the Sun God.", image: "https://via.placeholder.com/800x400?text=Konark+History+2" },
      { title: "Decline and Restoration", text: "Over centuries, the temple faced destruction but has been restored and preserved.", image: "https://via.placeholder.com/800x400?text=Konark+History+3" }
    ],
    quote: { text: "Heritage is our legacy from the past, what we live with today, and what we pass on to future generations.", author: "Edward T. Hall" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Konark+Gallery+2", caption: "Sun Chariot Wheels" },
      { src: "https://via.placeholder.com/400x300?text=Konark+Gallery+3", caption: "Temple Facade" }
    ],
    authorInfo: { name: "Ravi Kumar", avatar: "https://via.placeholder.com/100", bio: "Heritage writer & cultural researcher." },
    related: [
      { title: "Jagannath Temple, Puri", summary: "Nearby famous temple dedicated to Lord Jagannath.", image: "https://via.placeholder.com/80" },
      { title: "Konark Dance Festival", summary: "Annual festival showcasing classical dance forms.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Konark Sun Temple Blog 3
  {
    siteId: "sun-temple-konark",
    heroImage: "https://images.pexels.com/photos/11404493/pexels-photo-11404493.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Architecture", "Art", "Sculpture"],
    title: "Architectural Wonders of Konark Sun Temple",
    summary: "Dive deep into the intricate carvings, sculptures, and chariot design of Konark Sun Temple.",
    author: "Neha Singh",
    date: "2025-09-23",
    readTime: "8 min read",
    sections: [
      { title: "Chariot Wheels", text: "The temple is shaped like a gigantic chariot with 24 wheels, each adorned with intricate carvings.", image: "https://via.placeholder.com/800x400?text=Konark+Architecture+1" },
      { title: "Stone Carvings", text: "The walls and pillars feature detailed sculptures depicting daily life, deities, and mythical stories.", image: "https://via.placeholder.com/800x400?text=Konark+Architecture+2" },
      { title: "Sun God Shrine", text: "At the center is the sanctum dedicated to Surya, the Sun God.", image: "https://via.placeholder.com/800x400?text=Konark+Architecture+3" }
    ],
    quote: { text: "Art is the stored honey of the human soul.", author: "Theodore Dreiser" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Konark+Gallery+4", caption: "Stone Carvings" },
      { src: "https://via.placeholder.com/400x300?text=Konark+Gallery+5", caption: "Temple Chariot" }
    ],
    authorInfo: { name: "Neha Singh", avatar: "https://via.placeholder.com/100", bio: "Architectural photographer and blogger." },
    related: [
      { title: "Sun Temple, Modhera", summary: "Another famous Sun Temple in Gujarat.", image: "https://via.placeholder.com/80" },
      { title: "Heritage Sites in Odisha", summary: "Explore more architectural marvels in Odisha.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Jagannath Temple Blog 1
  {
    siteId: "jagannath-temple-puri",
    heroImage: "https://images.pexels.com/photos/33483173/pexels-photo-33483173.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Odisha", "Pilgrimage", "Culture"],
    title: "Exploring the Sacred Jagannath Temple",
    summary: "Discover the spiritual significance and history of Jagannath Temple in Puri.",
    author: "Anjali Das",
    date: "2025-09-20",
    readTime: "6 min read",
    sections: [
      { title: "History of the Temple", text: "The Jagannath Temple, dedicated to Lord Jagannath, dates back to the 12th century and is a major pilgrimage site in India.", image: "https://via.placeholder.com/800x400?text=Jagannath+History+1" },
      { title: "The Rath Yatra Festival", text: "Every year, the grand chariot festival attracts thousands of devotees from around the world.", image: "https://via.placeholder.com/800x400?text=Rath+Yatra" },
      { title: "Architecture & Sculptures", text: "The temple features stunning Kalinga-style architecture with intricate carvings and towering spires.", image: "https://via.placeholder.com/800x400?text=Jagannath+Architecture" }
    ],
    quote: { text: "Pilgrimage is not just a journey to a place but a journey to the soul.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Jagannath+Gallery+1", caption: "Main Temple Tower" },
      { src: "https://via.placeholder.com/400x300?text=Jagannath+Gallery+2", caption: "Rath Yatra Chariots" }
    ],
    authorInfo: { name: "Anjali Das", avatar: "https://via.placeholder.com/100", bio: "Cultural blogger and heritage researcher." },
    related: [
      { title: "Konark Sun Temple", summary: "Famous Sun Temple in Odisha.", image: "https://via.placeholder.com/80" },
      { title: "Puri Beach", summary: "Visit the scenic beaches near the temple.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Jagannath Temple Blog 3
  {
    siteId: "jagannath-temple-puri",
    heroImage: "https://images.pexels.com/photos/33452542/pexels-photo-33452542.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Pilgrimage", "Tradition", "Odisha"],
    title: "Architecture and Spirituality of Jagannath Temple",
    summary: "A detailed look at the temple's architecture and spiritual essence that attracts millions.",
    author: "Neha Singh",
    date: "2025-09-22",
    readTime: "8 min read",
    sections: [
      { title: "Temple Layout", text: "The temple complex includes several smaller shrines, a huge kitchen, and the main sanctum for Lord Jagannath.", image: "https://via.placeholder.com/800x400?text=Temple+Layout" },
      { title: "Sacred Rituals", text: "Daily rituals, offerings, and ceremonies maintain spiritual energy throughout the temple.", image: "https://via.placeholder.com/800x400?text=Temple+Rituals" },
      { title: "Art & Craft", text: "Exquisite carvings, murals, and iconography reflect Odisha’s rich artistic heritage.", image: "https://via.placeholder.com/800x400?text=Temple+Art" }
    ],
    quote: { text: "Where architecture meets devotion, the soul finds peace.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Temple+Art+1", caption: "Intricate Sculptures" },
      { src: "https://via.placeholder.com/400x300?text=Temple+Art+2", caption: "Temple Courtyard" }
    ],
    authorInfo: { name: "Neha Singh", avatar: "https://via.placeholder.com/100", bio: "Architectural photographer and blogger." },
    related: [
      { title: "Rath Yatra Festival", summary: "Annual celebration at Jagannath Temple.", image: "https://via.placeholder.com/80" },
      { title: "Konark Sun Temple", summary: "Explore nearby heritage sites.", image: "https://via.placeholder.com/80" }
    ]
  },
  {
    siteId: "humayun-tomb",
    heroImage: "https://images.pexels.com/photos/11310602/pexels-photo-11310602.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Photography", "Monuments", "History"],
    title: "Photographing Humayun's Tomb: Tips and Tricks",
    summary: "Capture the grandeur of Humayun's Tomb with these photography tips.",
    author: "Neha Singh",
    date: "2025-09-22",
    readTime: "5 min read",
    sections: [
      { title: "Angles & Perspectives", text: "Try shooting from the gardens to capture symmetry.", image: "https://via.placeholder.com/800x400?text=Photography+1" },
      { title: "Lighting", text: "Golden hour provides the best lighting for your photos.", image: "https://via.placeholder.com/800x400?text=Photography+2" }
    ],
    quote: { text: "Photography is the story I fail to put into words.", author: "Destin Sparks" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Humayun+Gallery+4", caption: "Sunset View" }
    ],
    authorInfo: { name: "Neha Singh", avatar: "https://via.placeholder.com/100", bio: "Professional travel photographer." },
    related: [
      { title: "Lotus Temple", summary: "Modern architectural marvel in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "Jama Masjid", summary: "Historic mosque in Old Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Qutub Minar Blog 1
  {
    siteId: "qutub-minar-delhi",
    heroImage: "https://images.pexels.com/photos/16063809/pexels-photo-16063809.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Heritage", "Architecture"],
    title: "The Magnificent Qutub Minar: Delhi's Iconic Tower",
    summary: "Discover the history and architectural marvels of Qutub Minar, a UNESCO World Heritage Site.",
    author: "Rahul Verma",
    date: "2025-09-23",
    readTime: "6 min read",
    sections: [
      { title: "Historical Background", text: "Built in the early 13th century by Qutb-ud-din Aibak, Qutub Minar stands as a symbol of Indo-Islamic architecture.", image: "https://via.placeholder.com/800x400?text=Qutub+History" },
      { title: "Architectural Features", text: "The tower is 73 meters tall, adorned with intricate carvings and inscriptions in Arabic.", image: "https://via.placeholder.com/800x400?text=Qutub+Architecture" },
      { title: "The Qutub Complex", text: "The surrounding complex houses ancient ruins, mosques, and the Iron Pillar of Delhi, making it a rich heritage site.", image: "https://via.placeholder.com/800x400?text=Qutub+Complex" }
    ],
    quote: { text: "History whispers through the stone, telling stories of empires.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+1", caption: "Qutub Minar from Base" },
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+2", caption: "Intricate Carvings" }
    ],
    authorInfo: { name: "Rahul Verma", avatar: "https://via.placeholder.com/100", bio: "Heritage blogger and history enthusiast." },
    related: [
      { title: "Humayun's Tomb", summary: "Another UNESCO site in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Famous war memorial in Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Qutub Minar Blog 3
  {
    siteId: "qutub-minar-delhi",
    heroImage: "https://images.pexels.com/photos/16063809/pexels-photo-16063809.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Heritage", "Delhi", "Monuments"],
    title: "Architectural Wonders of Qutub Minar",
    summary: "Exploring the artistic and architectural brilliance of Qutub Minar and its surroundings.",
    author: "Vikram Joshi",
    date: "2025-09-25",
    readTime: "8 min read",
    sections: [
      { title: "Design & Carvings", text: "Qutub Minar features alternating angular and circular flutings with intricate calligraphy and motifs.", image: "https://via.placeholder.com/800x400?text=Qutub+Design" },
      { title: "Iron Pillar of Delhi", text: "Located within the complex, the Iron Pillar is famous for its rust-resistant composition and historical inscriptions.", image: "https://via.placeholder.com/800x400?text=Iron+Pillar" },
      { title: "Cultural Significance", text: "The Qutub Minar complex represents the confluence of Hindu and Islamic architecture in medieval India.", image: "https://via.placeholder.com/800x400?text=Cultural+Significance" }
    ],
    quote: { text: "Monuments are timeless storytellers of civilization.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+5", caption: "Tower Close-Up" },
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+6", caption: "Complex View from Garden" }
    ],
    authorInfo: { name: "Vikram Joshi", avatar: "https://via.placeholder.com/100", bio: "Architectural historian and photographer." },
    related: [
      { title: "Red Fort", summary: "Mughal era fort in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "National war memorial.", image: "https://via.placeholder.com/80" }
    ]
  },
  // India Gate Blog 1
  {
    siteId: "india-gate-delhi",
    heroImage: "https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Monument", "Heritage"],
    title: "India Gate: A Tribute to Fallen Soldiers",
    summary: "Explore the history and significance of India Gate, Delhi’s iconic war memorial.",
    author: "Anjali Mehta",
    date: "2025-09-26",
    readTime: "5 min read",
    sections: [
      { title: "Historical Background", text: "India Gate was built in 1931 to commemorate the soldiers of the British Indian Army who died in World War I.", image: "https://via.placeholder.com/800x400?text=India+Gate+History" },
      { title: "Architectural Details", text: "Designed by Sir Edwin Lutyens, the 42-meter tall archway is made of sandstone and granite, featuring inscriptions of soldiers' names.", image: "https://via.placeholder.com/800x400?text=India+Gate+Architecture" },
      { title: "Surrounding Area", text: "The lush lawns surrounding India Gate are popular for evening walks, picnics, and national celebrations.", image: "https://via.placeholder.com/800x400?text=India+Gate+Grounds" }
    ],
    quote: { text: "A memorial that stands tall for valor and sacrifice.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+1", caption: "India Gate Front View" },
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+2", caption: "Lush Gardens" }
    ],
    authorInfo: { name: "Anjali Mehta", avatar: "https://via.placeholder.com/100", bio: "History blogger and cultural explorer." },
    related: [
      { title: "Qutub Minar", summary: "Iconic heritage tower in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "Humayun's Tomb", summary: "UNESCO World Heritage Site in Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },

  // India Gate Blog 2
  {
    siteId: "india-gate-delhi",
    heroImage: "https://images.pexels.com/photos/27196587/pexels-photo-27196587.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Tourism", "War Memorial"],
    title: "Visiting India Gate: Everything You Need to Know",
    summary: "A comprehensive guide for tourists visiting India Gate, Delhi.",
    author: "Rohit Sharma",
    date: "2025-09-27",
    readTime: "6 min read",
    sections: [
      { title: "Location & Access", text: "Situated on Rajpath, India Gate is easily accessible by metro, bus, and private vehicles.", image: "https://via.placeholder.com/800x400?text=India+Gate+Location" },
      { title: "Events & Ceremonies", text: "India Gate hosts the annual Republic Day parade and other national ceremonies, making it a hub of patriotic celebrations.", image: "https://via.placeholder.com/800x400?text=India+Gate+Events" },
      { title: "Best Visiting Hours", text: "Early mornings or evenings are ideal to enjoy cooler weather and beautiful lighting for photography.", image: "https://via.placeholder.com/800x400?text=Visiting+Tips" }
    ],
    quote: { text: "A symbol of bravery, peace, and national pride.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+3", caption: "Republic Day Parade" },
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+4", caption: "Evening Illumination" }
    ],
    authorInfo: { name: "Rohit Sharma", avatar: "https://via.placeholder.com/100", bio: "Travel and heritage writer based in Delhi." },
    related: [
      { title: "Red Fort", summary: "Historic Mughal fort in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "Rajpath", summary: "Central avenue connecting India Gate to Rashtrapati Bhavan.", image: "https://via.placeholder.com/80" }
    ]
  },
  {
    siteId: "qutub-minar-delhi",
    heroImage: "https://images.pexels.com/photos/30254900/pexels-photo-30254900.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Tourism", "UNESCO"],
    title: "Exploring the Qutub Minar Complex",
    summary: "A detailed guide to the Qutub Minar complex and its fascinating monuments.",
    author: "Sanya Kapoor",
    date: "2025-09-24",
    readTime: "7 min read",
    sections: [
      { title: "The Tower Structure", text: "Qutub Minar has five distinct storeys, each with a balcony and decorated with Quranic verses.", image: "https://via.placeholder.com/800x400?text=Qutub+Tower" },
      { title: "Nearby Monuments", text: "The complex includes Quwwat-ul-Islam Mosque, Alai Darwaza, and several tombs, reflecting rich Indo-Islamic artistry.", image: "https://via.placeholder.com/800x400?text=Qutub+Monuments" },
      { title: "Visiting Tips", text: "Best times to visit, entry rules, and photography tips to make the most of your trip.", image: "https://via.placeholder.com/800x400?text=Visiting+Tips" }
    ],
    quote: { text: "Every stone has a story, every arch whispers history.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+3", caption: "Qutub Minar Entrance" },
      { src: "https://via.placeholder.com/400x300?text=Qutub+Gallery+4", caption: "Alai Darwaza Arch" }
    ],
    authorInfo: { name: "Sanya Kapoor", avatar: "https://via.placeholder.com/100", bio: "Travel writer and cultural explorer." },
    related: [
      { title: "Humayun's Tomb", summary: "Historical tomb in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "Red Fort", summary: "Iconic Mughal fort in Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },
  // India Gate Blog 3
  {
    siteId: "india-gate-delhi",
    heroImage: "https://images.pexels.com/photos/19927022/pexels-photo-19927022.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Heritage", "Delhi", "Monuments"],
    title: "Architectural and Cultural Significance of India Gate",
    summary: "Unraveling the design, symbolism, and cultural importance of India Gate.",
    author: "Priya Nair",
    date: "2025-09-28",
    readTime: "7 min read",
    sections: [
      { title: "Design Elements", text: "The arch resembles the Arc de Triomphe in Paris but with unique Indian architectural influences.", image: "https://via.placeholder.com/800x400?text=India+Gate+Design" },
      { title: "Amar Jawan Jyoti", text: "Beneath the arch burns the Amar Jawan Jyoti, a tribute to unknown soldiers who died in wars post-independence.", image: "https://via.placeholder.com/800x400?text=Amar+Jawan+Jyoti" },
      { title: "Cultural Relevance", text: "India Gate is not just a monument; it symbolizes the nation’s respect for its heroes and serves as a gathering place for citizens.", image: "https://via.placeholder.com/800x400?text=Cultural+Relevance" }
    ],
    quote: { text: "A monument that honors the courage of countless souls.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+5", caption: "Night View of India Gate" },
      { src: "https://via.placeholder.com/400x300?text=India+Gate+Gallery+6", caption: "Ceremonial Guard" }
    ],
    authorInfo: { name: "Priya Nair", avatar: "https://via.placeholder.com/100", bio: "Cultural historian and writer." },
    related: [
      { title: "Rajpath", summary: "Central avenue in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "Red Fort", summary: "Historic Mughal fort.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Jama Masjid Blog 2
  {
    siteId: "jama-masjid-delhi",
    heroImage: "https://images.pexels.com/photos/11974152/pexels-photo-11974152.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Tourism", "Mosque"],
    title: "Exploring Jama Masjid: Tips for Visitors",
    summary: "A complete visitor’s guide to India’s largest mosque, Jama Masjid.",
    author: "Ayesha Siddiqui",
    date: "2025-09-27",
    readTime: "5 min read",
    sections: [
      { title: "Entry and Timings", text: "Open from sunrise to sunset, visitors can access the mosque for sightseeing and prayers, except during major festivals.", image: "https://via.placeholder.com/800x400?text=Jama+Masjid+Entry" },
      { title: "Dress Code & Etiquette", text: "Modest clothing is required; shoes must be removed before entering the prayer area.", image: "https://via.placeholder.com/800x400?text=Dress+Code" },
      { title: "Photography & Views", text: "Photography is allowed in certain areas. Climb the southern minaret for a panoramic view of Old Delhi.", image: "https://via.placeholder.com/800x400?text=Photography+Tips" }
    ],
    quote: { text: "Faith echoes in every stone of this magnificent mosque.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+3", caption: "Panoramic View from Minaret" },
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+4", caption: "Courtyard with Worshippers" }
    ],
    authorInfo: { name: "Ayesha Siddiqui", avatar: "https://via.placeholder.com/100", bio: "Travel blogger and cultural writer." },
    related: [
      { title: "Chandni Chowk", summary: "Vibrant market near Jama Masjid.", image: "https://via.placeholder.com/80" },
      { title: "Red Fort", summary: "Nearby Mughal fort and UNESCO World Heritage site.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Jama Masjid Blog 3
  {
    siteId: "jama-masjid-delhi",
    heroImage: "https://images.pexels.com/photos/4625536/pexels-photo-4625536.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Heritage", "Delhi", "Architecture"],
    title: "Jama Masjid: Architectural Marvel of Old Delhi",
    summary: "Delve into the design, history, and spiritual aura of Jama Masjid.",
    author: "Ravi Kapoor",
    date: "2025-09-28",
    readTime: "7 min read",
    sections: [
      { title: "Design Highlights", text: "Featuring 25m high domes and elegant minarets, Jama Masjid combines Persian and Mughal architectural styles.", image: "https://via.placeholder.com/800x400?text=Design+Highlights" },
      { title: "Significant Events", text: "The mosque hosts Friday prayers and Eid celebrations attended by thousands.", image: "https://via.placeholder.com/800x400?text=Significant+Events" },
      { title: "Visitor Experience", text: "Walk through the vast courtyard, admire intricate carvings, and feel the spiritual ambiance that permeates the mosque.", image: "https://via.placeholder.com/800x400?text=Visitor+Experience" }
    ],
    quote: { text: "Where architecture meets devotion, every corner tells a story.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+5", caption: "Main Prayer Hall" },
      { src: "https://via.placeholder.com/400x300?text=Jama+Masjid+Gallery+6", caption: "Courtyard from Above" }
    ],
    authorInfo: { name: "Ravi Kapoor", avatar: "https://via.placeholder.com/100", bio: "Heritage enthusiast and historian." },
    related: [
      { title: "Red Fort", summary: "Historic Mughal fort near Jama Masjid.", image: "https://via.placeholder.com/80" },
      { title: "Chandni Chowk", summary: "Historic market near Jama Masjid.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Lodhi Garden Blog 1
  {
    siteId: "lodhi-garden-delhi",
    heroImage: "https://images.pexels.com/photos/5200852/pexels-photo-5200852.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Garden", "Heritage"],
    title: "Lodhi Garden: A Walk Through History",
    summary: "Explore the serene Lodhi Garden and its Mughal-era tombs in the heart of Delhi.",
    author: "Nisha Verma",
    date: "2025-09-26",
    readTime: "5 min read",
    sections: [
      { title: "Historical Background", text: "Lodhi Garden houses the tombs of 15th and 16th-century rulers from the Lodhi dynasty, beautifully blending architecture with nature.", image: "https://via.placeholder.com/800x400?text=Lodhi+Garden+History" },
      { title: "Flora & Fauna", text: "Sprawling lawns, exotic trees, and seasonal flowers make it a paradise for nature lovers and photographers.", image: "https://via.placeholder.com/800x400?text=Flora+and+Fauna" },
      { title: "Visitor Activities", text: "Ideal for morning walks, yoga, bird watching, and photography, Lodhi Garden is a perfect escape from city chaos.", image: "https://via.placeholder.com/800x400?text=Visitor+Activities" }
    ],
    quote: { text: "A peaceful blend of history and greenery in the heart of Delhi.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+1", caption: "Historic Tombs" },
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+2", caption: "Morning Walks" }
    ],
    authorInfo: { name: "Nisha Verma", avatar: "https://via.placeholder.com/100", bio: "Travel writer and nature enthusiast." },
    related: [
      { title: "Humayun’s Tomb", summary: "Another historical garden in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Iconic monument nearby.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Lodhi Garden Blog 2
  {
    siteId: "lodhi-garden-delhi",
    heroImage: "https://images.pexels.com/photos/17087729/pexels-photo-17087729.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Heritage", "Leisure"],
    title: "Lodhi Garden: A Photographer’s Paradise",
    summary: "Tips and spots for capturing stunning photographs in Lodhi Garden.",
    author: "Rohit Malhotra",
    date: "2025-09-27",
    readTime: "6 min read",
    sections: [
      { title: "Sunrise and Sunset Spots", text: "The eastern lawns offer golden light in the morning, while the western tombs glow beautifully during sunset.", image: "https://via.placeholder.com/800x400?text=Sunrise+Spots" },
      { title: "Architectural Gems", text: "The Bara Gumbad and Shisha Gumbad tombs provide a perfect backdrop for heritage photography.", image: "https://via.placeholder.com/800x400?text=Architectural+Gems" },
      { title: "Floral Frames", text: "Seasonal blooms like marigolds and bougainvillea enhance garden shots during spring and monsoon.", image: "https://via.placeholder.com/800x400?text=Floral+Frames" }
    ],
    quote: { text: "Where history meets nature, every corner is a canvas.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+3", caption: "Bara Gumbad" },
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+4", caption: "Floral Blooms" }
    ],
    authorInfo: { name: "Rohit Malhotra", avatar: "https://via.placeholder.com/100", bio: "Professional photographer and travel blogger." },
    related: [
      { title: "Humayun’s Tomb", summary: "Historical garden nearby.", image: "https://via.placeholder.com/80" },
      { title: "Safdarjung Tomb", summary: "Mughal-era tomb in Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Lodhi Garden Blog 3
  {
    siteId: "lodhi-garden-delhi",
    heroImage: "https://images.pexels.com/photos/16973482/pexels-photo-16973482.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "History", "Nature"],
    title: "Lodhi Garden: A Serene Retreat in Delhi",
    summary: "Discover how Lodhi Garden combines heritage and leisure in the capital city.",
    author: "Priya Sharma",
    date: "2025-09-28",
    readTime: "5 min read",
    sections: [
      { title: "Walking Trails", text: "Lodhi Garden offers paved and unpaved trails ideal for jogging and peaceful strolls.", image: "https://via.placeholder.com/800x400?text=Walking+Trails" },
      { title: "Monuments and Tombs", text: "Explore architectural treasures like the tomb of Sikandar Lodi and Bara Gumbad.", image: "https://via.placeholder.com/800x400?text=Monuments+and+Tombs" },
      { title: "Community and Events", text: "The garden often hosts yoga sessions, photography walks, and community gatherings.", image: "https://via.placeholder.com/800x400?text=Community+Events" }
    ],
    quote: { text: "A green oasis preserving history in every corner.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+5", caption: "Shisha Gumbad" },
      { src: "https://via.placeholder.com/400x300?text=Lodhi+Garden+Gallery+6", caption: "Lush Lawns" }
    ],
    authorInfo: { name: "Priya Sharma", avatar: "https://via.placeholder.com/100", bio: "Travel and heritage enthusiast." },
    related: [
      { title: "Humayun’s Tomb", summary: "Historical landmark in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Famous Delhi monument nearby.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Rani ki Vav Blog 1
  {
    siteId: "rani-ki-vav",
    heroImage: "https://images.pexels.com/photos/161808/pexels-photo-161808.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Gujarat", "Heritage", "UNESCO"],
    title: "Rani ki Vav: Step into History",
    summary: "Explore the intricately carved stepwell of Patan, a UNESCO World Heritage site.",
    author: "Ananya Mehta",
    date: "2025-09-26",
    readTime: "6 min read",
    sections: [
      { title: "Historical Background", text: "Built in the 11th century by Queen Udayamati, Rani ki Vav is a marvel of stepwell architecture.", image: "https://via.placeholder.com/800x400?text=Historical+Background" },
      { title: "Architectural Highlights", text: "The stepwell features seven levels of stairs, ornate sculptures, and detailed carvings depicting deities and mythological scenes.", image: "https://via.placeholder.com/800x400?text=Architectural+Highlights" },
      { title: "Visitor Experience", text: "Visitors can descend the steps to explore the subterranean chambers and admire the intricate artwork.", image: "https://via.placeholder.com/800x400?text=Visitor+Experience" }
    ],
    quote: { text: "A timeless monument carved with devotion and artistry.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+1", caption: "Ornate Sculptures" },
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+2", caption: "Stepwell Chambers" }
    ],
    authorInfo: { name: "Ananya Mehta", avatar: "https://via.placeholder.com/100", bio: "Heritage enthusiast and travel blogger." },
    related: [
      { title: "Sun Temple, Konark", summary: "Another UNESCO World Heritage site.", image: "https://via.placeholder.com/80" },
      { title: "Brihadeeshwara Temple", summary: "Magnificent South Indian temple.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Rani ki Vav Blog 2
  {
    siteId: "rani-ki-vav",
    heroImage: "https://images.pexels.com/photos/18330503/pexels-photo-18330503.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Gujarat", "UNESCO", "Architecture"],
    title: "Exploring the Depths of Rani ki Vav",
    summary: "An in-depth look at the seven levels of this architectural masterpiece.",
    author: "Rishi Kapoor",
    date: "2025-09-27",
    readTime: "7 min read",
    sections: [
      { title: "The Seven Levels", text: "Each level is adorned with elaborate carvings and sculptures, reflecting religious and cultural themes.", image: "https://via.placeholder.com/800x400?text=Seven+Levels" },
      { title: "Sculptural Artistry", text: "Over 500 principal sculptures adorn the stepwell, representing gods, goddesses, and celestial beings.", image: "https://via.placeholder.com/800x400?text=Sculptural+Artistry" },
      { title: "Cultural Significance", text: "The stepwell served both functional and ceremonial purposes, providing water and spiritual ambiance.", image: "https://via.placeholder.com/800x400?text=Cultural+Significance" }
    ],
    quote: { text: "A subterranean marvel of devotion and design.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+3", caption: "Stepwell Stairs" },
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+4", caption: "Deity Sculptures" }
    ],
    authorInfo: { name: "Rishi Kapoor", avatar: "https://via.placeholder.com/100", bio: "Architecture historian and travel writer." },
    related: [
      { title: "Humayun’s Tomb", summary: "Historical garden tomb in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Iconic monument nearby.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Rani ki Vav Blog 3
  {
    siteId: "rani-ki-vav",
    heroImage: "https://images.pexels.com/photos/19098729/pexels-photo-19098729.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Stepwell", "Heritage", "Gujarat"],
    title: "Rani ki Vav: Architectural Wonder of India",
    summary: "Discover the architectural brilliance and historical importance of Rani ki Vav.",
    author: "Sneha Desai",
    date: "2025-09-28",
    readTime: "6 min read",
    sections: [
      { title: "Rediscovery", text: "The stepwell was rediscovered in the 1980s and restored to its former glory.", image: "https://via.placeholder.com/800x400?text=Rediscovery" },
      { title: "Intricate Carvings", text: "The walls depict Hindu deities, apsaras, and motifs, showcasing exquisite craftsmanship.", image: "https://via.placeholder.com/800x400?text=Intricate+Carvings" },
      { title: "Tourist Tips", text: "Best visited in the morning or late afternoon to avoid crowds and capture perfect photos.", image: "https://via.placeholder.com/800x400?text=Tourist+Tips" }
    ],
    quote: { text: "A stepwell that tells stories of art, devotion, and royalty.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+5", caption: "Carved Panels" },
      { src: "https://via.placeholder.com/400x300?text=Rani+ki+Vav+Gallery+6", caption: "Subterranean Pathways" }
    ],
    authorInfo: { name: "Sneha Desai", avatar: "https://via.placeholder.com/100", bio: "Heritage travel blogger." },
    related: [
      { title: "Sun Temple, Konark", summary: "UNESCO World Heritage site.", image: "https://via.placeholder.com/80" },
      { title: "Brihadeeshwara Temple", summary: "South Indian architectural marvel.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Safdarjung Tomb Blog 1
  {
    siteId: "safdarjung-tomb",
    heroImage: "https://images.pexels.com/photos/2792601/pexels-photo-2792601.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Mughal", "Heritage"],
    title: "Exploring Safdarjung Tomb: Mughal Elegance",
    summary: "Discover the ornate architecture and serene gardens of Safdarjung Tomb in Delhi.",
    author: "Raghav Sharma",
    date: "2025-09-26",
    readTime: "6 min read",
    sections: [
      { title: "Historical Background", text: "Built in 1754 for Nawab Safdarjung, it reflects late Mughal architecture.", image: "https://via.placeholder.com/800x400?text=Historical+Background" },
      { title: "Architecture & Gardens", text: "The tomb is surrounded by a charbagh-style garden, with impressive sandstone and marble designs.", image: "https://via.placeholder.com/800x400?text=Architecture+&+Gardens" },
      { title: "Visitor Experience", text: "A peaceful escape in Delhi, ideal for photography and learning Mughal history.", image: "https://via.placeholder.com/800x400?text=Visitor+Experience" }
    ],
    quote: { text: "A majestic reminder of the Mughal era's grace.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+1", caption: "Front View" },
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+2", caption: "Interior Details" }
    ],
    authorInfo: { name: "Raghav Sharma", avatar: "https://via.placeholder.com/100", bio: "Heritage traveler and photographer." },
    related: [
      { title: "Humayun's Tomb", summary: "Iconic Mughal tomb nearby.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Famous monument in Delhi.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Safdarjung Tomb Blog 2
  {
    siteId: "safdarjung-tomb",
    heroImage: "https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Mughal", "Architecture"],
    title: "A Walk Through Safdarjung Tomb",
    summary: "Step into the grandeur of one of Delhi's last Mughal mausoleums.",
    author: "Megha Verma",
    date: "2025-09-27",
    readTime: "7 min read",
    sections: [
      { title: "Design & Layout", text: "The tomb features a central dome, high gateways, and symmetrical gardens in the Mughal style.", image: "https://via.placeholder.com/800x400?text=Design+&+Layout" },
      { title: "Artistic Details", text: "Intricate carvings, arches, and stonework reflect the elegance of late Mughal design.", image: "https://via.placeholder.com/800x400?text=Artistic+Details" },
      { title: "Cultural Significance", text: "The tomb represents the era's architectural culmination and Nawab Safdarjung's legacy.", image: "https://via.placeholder.com/800x400?text=Cultural+Significance" }
    ],
    quote: { text: "Elegance carved in stone, echoing the Mughal past.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+3", caption: "Charbagh Garden" },
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+4", caption: "Side View Arches" }
    ],
    authorInfo: { name: "Megha Verma", avatar: "https://via.placeholder.com/100", bio: "History researcher and writer." },
    related: [
      { title: "Qutub Minar", summary: "Delhi's historic tower.", image: "https://via.placeholder.com/80" },
      { title: "Lodhi Garden", summary: "Historic tombs in landscaped gardens.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Safdarjung Tomb Blog 3
  {
    siteId: "safdarjung-tomb",
    heroImage: "https://images.pexels.com/photos/2299338/pexels-photo-2299338.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Delhi", "Heritage", "Tourism"],
    title: "Safdarjung Tomb: A Mughal Masterpiece",
    summary: "Learn about the grandeur, art, and history of Safdarjung Tomb.",
    author: "Karan Mehta",
    date: "2025-09-28",
    readTime: "6 min read",
    sections: [
      { title: "Rediscovery & Preservation", text: "After years of neglect, the tomb has been preserved as an important historical site.", image: "https://via.placeholder.com/800x400?text=Rediscovery+&+Preservation" },
      { title: "Intricate Craftsmanship", text: "Delicate stonework and Mughal motifs highlight the skills of 18th-century artisans.", image: "https://via.placeholder.com/800x400?text=Intricate+Craftsmanship" },
      { title: "Tourist Tips", text: "Best visited in the morning for soft light and minimal crowds.", image: "https://via.placeholder.com/800x400?text=Tourist+Tips" }
    ],
    quote: { text: "A mausoleum that whispers tales of Delhi's Mughal era.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+5", caption: "Central Dome" },
      { src: "https://via.placeholder.com/400x300?text=Safdarjung+Tomb+Gallery+6", caption: "Garden Pathways" }
    ],
    authorInfo: { name: "Karan Mehta", avatar: "https://via.placeholder.com/100", bio: "Delhi heritage enthusiast." },
    related: [
      { title: "Humayun’s Tomb", summary: "Famous Mughal tomb in Delhi.", image: "https://via.placeholder.com/80" },
      { title: "India Gate", summary: "Prominent landmark nearby.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Brihadeeshwara Temple Blog 1
  {
    siteId: "brihadeeshwara-temple",
    heroImage: "https://images.pexels.com/photos/13294869/pexels-photo-13294869.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Thanjavur", "Tamil Nadu", "Chola", "Heritage"],
    title: "Brihadeeshwara Temple: The Magnificent Chola Marvel",
    summary: "Explore the grandeur of Brihadeeshwara Temple, a UNESCO World Heritage site in Thanjavur.",
    author: "Arjun Ramesh",
    date: "2025-09-26",
    readTime: "7 min read",
    sections: [
      { title: "Historical Significance", text: "Built in the 11th century by Raja Raja Chola I, the temple stands as a symbol of Chola power and devotion.", image: "https://via.placeholder.com/800x400?text=Historical+Significance" },
      { title: "Architecture & Sculpture", text: "Famous for its massive vimana and intricate sculptures, the temple is a masterpiece of Dravidian architecture.", image: "https://via.placeholder.com/800x400?text=Architecture+&+Sculpture" },
      { title: "Visitor Insights", text: "A spiritual and cultural experience with large courtyards, bronze statues, and detailed carvings.", image: "https://via.placeholder.com/800x400?text=Visitor+Insights" }
    ],
    quote: { text: "A monumental tribute to devotion and artistry.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+1", caption: "Vimana" },
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+2", caption: "Nandi Statue" }
    ],
    authorInfo: { name: "Arjun Ramesh", avatar: "https://via.placeholder.com/100", bio: "South Indian heritage enthusiast." },
    related: [
      { title: "Meenakshi Temple", summary: "Iconic temple in Madurai.", image: "https://via.placeholder.com/80" },
      { title: "Chidambaram Temple", summary: "Famous Chola-era temple.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Brihadeeshwara Temple Blog 2
  {
    siteId: "brihadeeshwara-temple",
    heroImage: "https://i.postimg.cc/Y90FVwZF/temp-Imagez-YEveu.avif?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Thanjavur", "Chola", "Temple Architecture"],
    title: "A Journey Through Brihadeeshwara Temple",
    summary: "Step into the legacy of the Cholas by exploring the grandeur and art of Brihadeeshwara Temple.",
    author: "Meera Iyer",
    date: "2025-09-27",
    readTime: "6 min read",
    sections: [
      { title: "Design & Structure", text: "The temple features a towering vimana, massive gopurams, and a vast courtyard surrounded by mandapams.", image: "https://via.placeholder.com/800x400?text=Design+&+Structure" },
      { title: "Artistic Details", text: "Marvel at exquisite frescoes, inscriptions, and sculptural details narrating the Chola dynasty's stories.", image: "https://via.placeholder.com/800x400?text=Artistic+Details" },
      { title: "Festivals & Rituals", text: "Witness traditional festivals like Maha Shivaratri, drawing devotees from across India.", image: "https://via.placeholder.com/800x400?text=Festivals+&+Rituals" }
    ],
    quote: { text: "Where stone narrates stories of devotion and power.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+3", caption: "Main Hall" },
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+4", caption: "Sculpted Pillars" }
    ],
    authorInfo: { name: "Meera Iyer", avatar: "https://via.placeholder.com/100", bio: "Architectural historian and writer." },
    related: [
      { title: "Gangaikonda Cholapuram Temple", summary: "Another Chola marvel nearby.", image: "https://via.placeholder.com/80" },
      { title: "Thanjavur Palace", summary: "Historical landmark in Thanjavur.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Brihadeeshwara Temple Blog 3
  {
    siteId: "brihadeeshwara-temple",
    heroImage: "https://images.pexels.com/photos/28464755/pexels-photo-28464755.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Dravidian", "Heritage", "Thanjavur"],
    title: "Brihadeeshwara Temple: A Glimpse into Chola Grandeur",
    summary: "Discover the rich history, art, and cultural significance of Brihadeeshwara Temple.",
    author: "Sanjay R.",
    date: "2025-09-28",
    readTime: "7 min read",
    sections: [
      { title: "Historical Context", text: "Commissioned by Raja Raja Chola I, the temple marks the zenith of Chola architecture and devotion.", image: "https://via.placeholder.com/800x400?text=Historical+Context" },
      { title: "Architectural Marvels", text: "From the towering vimana to intricately carved ceilings, the temple is a blend of scale and detail.", image: "https://via.placeholder.com/800x400?text=Architectural+Marvels" },
      { title: "Visitor Experience", text: "A must-visit for history buffs, art lovers, and devotees seeking spiritual connection.", image: "https://via.placeholder.com/800x400?text=Visitor+Experience" }
    ],
    quote: { text: "A temple that embodies devotion, history, and artistry.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+5", caption: "Courtyard View" },
      { src: "https://via.placeholder.com/400x300?text=Brihadeeshwara+Temple+Gallery+6", caption: "Vimana Top" }
    ],
    authorInfo: { name: "Sanjay R.", avatar: "https://via.placeholder.com/100", bio: "Cultural heritage writer." },
    related: [
      { title: "Thanjavur Art Museum", summary: "Explore Chola-era artifacts.", image: "https://via.placeholder.com/80" },
      { title: "Meenakshi Temple", summary: "Famous temple in Tamil Nadu.", image: "https://via.placeholder.com/80" }
    ]
  },
  // Badrinath Temple Blog 1
  {
    siteId: "badrinath-temple",
    heroImage: "https://images.pexels.com/photos/19019326/pexels-photo-19019326.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Uttarakhand", "Himalayas", "Pilgrimage", "Hinduism"],
    title: "Badrinath Temple: The Abode of Lord Vishnu",
    summary: "Explore the sacred Badrinath Temple nestled in the Garhwal Himalayas, a major pilgrimage site for devotees of Lord Vishnu.",
    author: "Rohit Sharma",
    date: "2025-09-29",
    readTime: "6 min read",
    sections: [
      { title: "Historical Significance", text: "Badrinath Temple has been a revered site for centuries, mentioned in ancient scriptures like the Char Dham pilgrimage texts.", image: "https://via.placeholder.com/800x400?text=Historical+Significance" },
      { title: "Architecture & Design", text: "The temple features a North-Indian style design with a colorful facade and intricate carvings depicting Hindu mythology.", image: "https://via.placeholder.com/800x400?text=Architecture+&+Design" },
      { title: "Festivals & Rituals", text: "Mata Murti Fair and the opening/closing ceremonies mark important events, attracting thousands of pilgrims.", image: "https://via.placeholder.com/800x400?text=Festivals+&+Rituals" }
    ],
    quote: { text: "A spiritual journey into the heart of the Himalayas.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+1", caption: "Temple Front View" },
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+2", caption: "Garbhagriha" }
    ],
    authorInfo: { name: "Rohit Sharma", avatar: "https://via.placeholder.com/100", bio: "Devotee and travel writer." },
    related: [
      { title: "Kedarnath Temple", summary: "Nearby sacred Shiva temple.", image: "https://via.placeholder.com/80" },
      { title: "Hemkund Sahib", summary: "Important Sikh pilgrimage site.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Badrinath Temple Blog 2
  {
    siteId: "badrinath-temple",
    heroImage: "https://images.pexels.com/photos/15017640/pexels-photo-15017640.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
    tags: ["Char Dham", "Himalayas", "Spirituality"],
    title: "A Pilgrimage to Badrinath Temple",
    summary: "Discover the spiritual essence and breathtaking surroundings of Badrinath Temple on a journey of devotion and tranquility.",
    author: "Neha Joshi",
    date: "2025-09-30",
    readTime: "7 min read",
    sections: [
      { title: "Journey to the Himalayas", text: "The path to Badrinath is surrounded by stunning mountain views, rivers, and valleys offering a serene pilgrimage experience.", image: "https://via.placeholder.com/800x400?text=Journey+to+Himalayas" },
      { title: "Temple Interior", text: "Inside the sanctum, the idol of Lord Badrinarayan is adorned with gold and silver, reflecting the devotion of centuries.", image: "https://via.placeholder.com/800x400?text=Temple+Interior" },
      { title: "Visitor Guidelines", text: "Pilgrims are advised to follow temple rituals, timings, and maintain the sanctity of this sacred space.", image: "https://via.placeholder.com/800x400?text=Visitor+Guidelines" }
    ],
    quote: { text: "A journey of faith amidst the clouds and peaks.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+3", caption: "Mountain Backdrop" },
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+4", caption: "Pilgrims at the Temple" }
    ],
    authorInfo: { name: "Neha Joshi", avatar: "https://via.placeholder.com/100", bio: "Travel and culture blogger." },
    related: [
      { title: "Gangotri Temple", summary: "Source of the holy Ganges river.", image: "https://via.placeholder.com/80" },
      { title: "Yamunotri Temple", summary: "Sacred site of Yamuna river.", image: "https://via.placeholder.com/80" }
    ]
  },

  // Badrinath Temple Blog 3
  {
    siteId: "badrinath-temple",
    heroImage: "https://via.placeholder.com/1200x600?text=Badrinath+Temple+3",
    tags: ["Devotion", "Himalayas", "Indian Temples"],
    title: "Exploring the Sacred Badrinath Temple",
    summary: "Learn about the history, architecture, and spiritual significance of Badrinath Temple, a cornerstone of the Char Dham pilgrimage.",
    author: "Vikram Singh",
    date: "2025-10-01",
    readTime: "8 min read",
    sections: [
      { title: "Historical Background", text: "Constructed centuries ago, Badrinath has been a major pilgrimage site attracting devotees from across the country.", image: "https://via.placeholder.com/800x400?text=Historical+Background" },
      { title: "Architecture & Art", text: "The temple showcases North Indian Nagara-style architecture with a colorful facade and intricate carvings of deities.", image: "https://via.placeholder.com/800x400?text=Architecture+&+Art" },
      { title: "Spiritual Experience", text: "Devotees often report a deep sense of peace and connection when visiting Badrinath, surrounded by snow-capped mountains.", image: "https://via.placeholder.com/800x400?text=Spiritual+Experience" }
    ],
    quote: { text: "A divine abode perched high in the Himalayas.", author: "Anonymous" },
    gallery: [
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+5", caption: "Temple Courtyard" },
      { src: "https://via.placeholder.com/400x300?text=Badrinath+Temple+Gallery+6", caption: "Sacred Idol" }
    ],
    authorInfo: { name: "Vikram Singh", avatar: "https://via.placeholder.com/100", bio: "Himalayan travel writer." },
    related: [
      { title: "Kedarnath Temple", summary: "Renowned Shiva temple nearby.", image: "https://via.placeholder.com/80" },
      { title: "Bhimtal", summary: "Scenic hill station in Uttarakhand.", image: "https://via.placeholder.com/80" }
    ]
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected ✅");

    await Blog.deleteMany();
    await Blog.insertMany(blogs);

    console.log("All Blogs Seeded Successfully ✅");
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
