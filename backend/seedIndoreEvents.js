const mongoose = require('mongoose');
const EventType = require('./models/EventType');
require('dotenv').config();

const indoreEvents = [
  {
    eventName: "Baby Shower - Vijay Nagar",
    category: "Party",
    image: "https://images.unsplash.com/photo-1576032796234-98d9fbe58590?w=600",
    description: "Joyful baby shower celebration in Vijay Nagar with themes and games",
    startingPrice: 60000,
    keywords: ["baby", "shower", "vijay nagar", "celebration", "pregnancy"],
    city: "Indore",
    area: "Vijay Nagar"
  },
  {
    eventName: "Birthday Party - Palasia",
    category: "Party",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600",
    description: "Fun-filled birthday party in Palasia with themes and entertainment",
    startingPrice: 75000,
    keywords: ["birthday", "party", "palasia", "celebration", "cake", "fun"],
    city: "Indore",
    area: "Palasia"
  },
  {
    eventName: "Wedding Ceremony - Rajwada",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=600",
    description: "Traditional wedding ceremony at Rajwada with royal ambiance",
    startingPrice: 500000,
    keywords: ["wedding", "marriage", "rajwada", "ceremony", "bride", "groom"],
    city: "Indore",
    area: "Rajwada"
  },
  {
    eventName: "Corporate Meeting - MG Road",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1497366216548-375f70306eb3?w=600",
    description: "Professional corporate meeting on MG Road with all amenities",
    startingPrice: 150000,
    keywords: ["corporate", "meeting", "mg road", "business", "conference"],
    city: "Indore",
    area: "MG Road"
  },
  {
    eventName: "Anniversary Party - Bhawarkua",
    category: "Party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
    description: "Romantic anniversary celebration in Bhawarkua with personalized touches",
    startingPrice: 120000,
    keywords: ["anniversary", "celebration", "bhawarkua", "romantic", "couple"],
    city: "Indore",
    area: "Bhawarkua"
  },
  {
    eventName: "DJ Night - Sapna Sangeeta",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1516450139917-9bb5e4b444c9?w=600",
    description: "High-energy DJ night party in Sapna Sangeeta with music and dance",
    startingPrice: 200000,
    keywords: ["dj", "party", "sapna sangeeta", "music", "dance", "night"],
    city: "Indore",
    area: "Sapna Sangeeta"
  },
  {
    eventName: "Art Exhibition - Geeta Bhawan",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600",
    description: "Art exhibition showcasing local artists at Geeta Bhawan",
    startingPrice: 180000,
    keywords: ["art", "exhibition", "geeta bhawan", "gallery", "culture"],
    city: "Indore",
    area: "Geeta Bhawan"
  },
  {
    eventName: "Tech Conference - Malviya Nagar",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
    description: "Technology conference in Malviya Nagar with speakers and workshops",
    startingPrice: 350000,
    keywords: ["tech", "conference", "malviya nagar", "technology", "innovation"],
    city: "Indore",
    area: "Malviya Nagar"
  },
  {
    eventName: "Product Launch - RNT Marg",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    description: "Grand product launch event on RNT Marg with media coverage",
    startingPrice: 800000,
    keywords: ["product", "launch", "rnt marg", "corporate", "marketing"],
    city: "Indore",
    area: "RNT Marg"
  },
  {
    eventName: "Food Festival - Sarafa",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
    description: "Delicious food festival at Sarafa with diverse Indore cuisines",
    startingPrice: 250000,
    keywords: ["food", "festival", "sarafa", "cuisine", "indore", "street food"],
    city: "Indore",
    area: "Sarafa"
  },
  {
    eventName: "Mehndi Ceremony - Navlakha",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1578683010155-f49f17be12c6?w=600",
    description: "Traditional mehndi ceremony in Navlakha with music and celebrations",
    startingPrice: 80000,
    keywords: ["mehndi", "ceremony", "navlakha", "wedding", "traditional"],
    city: "Indore",
    area: "Navlakha"
  },
  {
    eventName: "Sangeet Night - LIG Colony",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
    description: "Musical sangeet night in LIG Colony with dance and entertainment",
    startingPrice: 120000,
    keywords: ["sangeet", "wedding", "lig colony", "music", "dance"],
    city: "Indore",
    area: "LIG Colony"
  },
  {
    eventName: "Engagement Party - HIG Colony",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
    description: "Beautiful engagement party in HIG Colony with family and friends",
    startingPrice: 100000,
    keywords: ["engagement", "party", "hig colony", "wedding", "couple"],
    city: "Indore",
    area: "HIG Colony"
  },
  {
    eventName: "Team Building - Khatiwala Tank",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1515378791036-0648a815d674?w=600",
    description: "Interactive team building activities near Khatiwala Tank",
    startingPrice: 80000,
    keywords: ["team", "building", "khatiwala tank", "corporate", "activities"],
    city: "Indore",
    area: "Khatiwala Tank"
  },
  {
    eventName: "Fashion Show - Annapurna",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
    description: "Glamorous fashion show in Annapurna with designers and models",
    startingPrice: 450000,
    keywords: ["fashion", "show", "annapurna", "designer", "models", "runway"],
    city: "Indore",
    area: "Annapurna"
  },
  {
    eventName: "Sports Tournament - Rau",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
    description: "Exciting sports tournament in Rau with various competitions",
    startingPrice: 150000,
    keywords: ["sports", "tournament", "rau", "competition", "athletics"],
    city: "Indore",
    area: "Rau"
  },
  {
    eventName: "Workshop - Pardesipura",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600",
    description: "Educational workshop in Pardesipura with hands-on learning",
    startingPrice: 60000,
    keywords: ["workshop", "education", "pardesipura", "learning", "training"],
    city: "Indore",
    area: "Pardesipura"
  },
  {
    eventName: "Religious Ceremony - Banganga",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1578683010155-f49f17be12c6?w=600",
    description: "Traditional religious ceremony in Banganga with cultural rituals",
    startingPrice: 70000,
    keywords: ["religious", "ceremony", "banganga", "spiritual", "traditional"],
    city: "Indore",
    area: "Banganga"
  },
  {
    eventName: "Marathon Event - Yeshwant Road",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1571738403167-8510c4b370d8?w=600",
    description: "Community marathon event on Yeshwant Road for all fitness levels",
    startingPrice: 100000,
    keywords: ["marathon", "running", "yeshwant road", "fitness", "community"],
    city: "Indore",
    area: "Yeshwant Road"
  },
  {
    eventName: "Seminar - Bhandara Road",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600",
    description: "Informative seminar on Bhandara Road with expert speakers",
    startingPrice: 40000,
    keywords: ["seminar", "education", "bhandara road", "speaker", "knowledge"],
    city: "Indore",
    area: "Bhandara Road"
  }
];

async function seedIndoreEvents() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing events
    await EventType.deleteMany({});
    console.log('Cleared existing events');

    // Insert Indore events
    await EventType.insertMany(indoreEvents);
    console.log(`${indoreEvents.length} Indore events inserted successfully`);

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding Indore events:', error);
    process.exit(1);
  }
}

seedIndoreEvents();
