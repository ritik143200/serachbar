const mongoose = require('mongoose');
const EventType = require('./models/EventType');
require('dotenv').config();

const extendedEvents = [
  // Baby Shower Events
  {
    eventName: "Baby Shower",
    category: "Party",
    image: "https://images.unsplash.com/photo-1576032796234-98d9fbe58590?w=400",
    description: "Joyful baby shower celebrations with themes and games",
    startingPrice: 60000,
    keywords: ["baby", "shower", "celebration", "pregnancy", "family"],
    city: "Mumbai"
  },
  {
    eventName: "Gender Reveal Party",
    category: "Party",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503e?w=400",
    description: "Exciting gender reveal parties with creative announcements",
    startingPrice: 45000,
    keywords: ["gender", "reveal", "baby", "announcement", "party"],
    city: "Delhi"
  },
  {
    eventName: "Baby Naming Ceremony",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1578683010155-f49f17be12c6?w=400",
    description: "Traditional baby naming ceremony with cultural rituals",
    startingPrice: 55000,
    keywords: ["naming", "ceremony", "baby", "traditional", "cultural"],
    city: "Bangalore"
  },

  // Birthday Parties
  {
    eventName: "Birthday Party",
    category: "Party",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400",
    description: "Fun-filled birthday parties for all ages with themes and entertainment",
    startingPrice: 75000,
    keywords: ["birthday", "party", "celebration", "cake", "fun", "kids"],
    city: "Mumbai"
  },
  {
    eventName: "Kids Birthday Bash",
    category: "Party",
    image: "https://images.unsplash.com/photo-1533227268428-f9ed0300ff2e?w=400",
    description: "Exciting kids birthday parties with games and entertainment",
    startingPrice: 50000,
    keywords: ["kids", "birthday", "games", "entertainment", "children"],
    city: "Delhi"
  },
  {
    eventName: "Sweet 16 Celebration",
    category: "Party",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
    description: "Memorable sweet 16 birthday celebrations with themes",
    startingPrice: 120000,
    keywords: ["sweet", "16", "birthday", "teen", "celebration"],
    city: "Bangalore"
  },
  {
    eventName: "50th Birthday Party",
    category: "Party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
    description: "Elegant 50th birthday celebrations with family and friends",
    startingPrice: 200000,
    keywords: ["50th", "birthday", "milestone", "family", "celebration"],
    city: "Mumbai"
  },

  // Anniversary Celebrations
  {
    eventName: "Anniversary Celebration",
    category: "Party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
    description: "Romantic anniversary celebrations with personalized touches",
    startingPrice: 120000,
    keywords: ["anniversary", "celebration", "romantic", "couple", "milestone"],
    city: "Mumbai"
  },
  {
    eventName: "25th Silver Anniversary",
    category: "Party",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
    description: "Grand silver anniversary celebrations with family and friends",
    startingPrice: 300000,
    keywords: ["silver", "anniversary", "25th", "milestone", "family"],
    city: "Delhi"
  },
  {
    eventName: "50th Golden Anniversary",
    category: "Party",
    image: "https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=400",
    description: "Golden anniversary celebrations with traditional and modern elements",
    startingPrice: 500000,
    keywords: ["golden", "anniversary", "50th", "milestone", "traditional"],
    city: "Bangalore"
  },

  // Corporate Events
  {
    eventName: "Corporate Meeting",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1497366216548-375f70306eb3?w=400",
    description: "Professional corporate meetings and conferences with all amenities",
    startingPrice: 150000,
    keywords: ["corporate", "meeting", "business", "conference", "professional"],
    city: "Bangalore"
  },
  {
    eventName: "Business Conference",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
    description: "Large-scale business conferences with networking opportunities",
    startingPrice: 400000,
    keywords: ["business", "conference", "networking", "professional", "corporate"],
    city: "Delhi"
  },
  {
    eventName: "Team Building Event",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1515378791036-0648a815d674?w=400",
    description: "Interactive team building activities and exercises",
    startingPrice: 80000,
    keywords: ["team", "building", "corporate", "activities", "teamwork"],
    city: "Mumbai"
  },
  {
    eventName: "Annual Company Gala",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400",
    description: "Elegant annual company gala dinners and awards",
    startingPrice: 600000,
    keywords: ["annual", "gala", "corporate", "awards", "dinner"],
    city: "Bangalore"
  },

  // Art & Cultural Events
  {
    eventName: "Art Exhibition",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400",
    description: "Art exhibitions showcasing local and international artists",
    startingPrice: 180000,
    keywords: ["art", "exhibition", "gallery", "culture", "creative"],
    city: "Delhi"
  },
  {
    eventName: "Music Concert",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
    description: "Live music concerts with local and international artists",
    startingPrice: 350000,
    keywords: ["music", "concert", "live", "performance", "entertainment"],
    city: "Mumbai"
  },
  {
    eventName: "Dance Performance",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=400",
    description: "Traditional and contemporary dance performances",
    startingPrice: 120000,
    keywords: ["dance", "performance", "cultural", "traditional", "contemporary"],
    city: "Bangalore"
  },
  {
    eventName: "Poetry Reading",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
    description: "Intimate poetry reading sessions with renowned poets",
    startingPrice: 45000,
    keywords: ["poetry", "reading", "literature", "cultural", "arts"],
    city: "Delhi"
  },

  // DJ & Entertainment Events
  {
    eventName: "DJ Night Party",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1516450139917-9bb5e4b444c9?w=400",
    description: "High-energy DJ night parties with music and dance",
    startingPrice: 200000,
    keywords: ["dj", "party", "music", "dance", "night"],
    city: "Bangalore"
  },
  {
    eventName: "Beach Party",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=400",
    description: "Fun beach parties with music, drinks, and entertainment",
    startingPrice: 180000,
    keywords: ["beach", "party", "music", "summer", "fun"],
    city: "Mumbai"
  },
  {
    eventName: "Pool Party",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
    description: "Refreshing pool parties with music and entertainment",
    startingPrice: 150000,
    keywords: ["pool", "party", "summer", "music", "refreshing"],
    city: "Delhi"
  },

  // Wedding Events
  {
    eventName: "Wedding Ceremony",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=400",
    description: "Complete wedding ceremony planning and execution with traditional and modern options",
    startingPrice: 250000,
    keywords: ["wedding", "marriage", "ceremony", "bride", "groom", "reception"],
    city: "Delhi"
  },
  {
    eventName: "Mehndi Ceremony",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1578683010155-f49f17be12c6?w=400",
    description: "Traditional mehndi ceremony with music and celebrations",
    startingPrice: 80000,
    keywords: ["mehndi", "ceremony", "wedding", "traditional", "henna"],
    city: "Mumbai"
  },
  {
    eventName: "Sangeet Night",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
    description: "Musical sangeet night with dance and entertainment",
    startingPrice: 120000,
    keywords: ["sangeet", "wedding", "music", "dance", "night"],
    city: "Bangalore"
  },
  {
    eventName: "Engagement Party",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
    description: "Beautiful engagement parties with family and friends",
    startingPrice: 100000,
    keywords: ["engagement", "party", "wedding", "couple", "celebration"],
    city: "Delhi"
  },

  // Tech Conferences
  {
    eventName: "Tech Conference",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
    description: "Technology conferences with speakers, workshops, and networking",
    startingPrice: 350000,
    keywords: ["tech", "conference", "technology", "innovation", "startup"],
    city: "Bangalore"
  },
  {
    eventName: "Startup Pitch Event",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    description: "Startup pitch events with investors and networking",
    startingPrice: 200000,
    keywords: ["startup", "pitch", "investors", "funding", "entrepreneurship"],
    city: "Mumbai"
  },
  {
    eventName: "AI Summit",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400",
    description: "Artificial Intelligence summit with experts and workshops",
    startingPrice: 500000,
    keywords: ["ai", "artificial", "intelligence", "summit", "technology"],
    city: "Delhi"
  },

  // Product Launch Events
  {
    eventName: "Product Launch",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    description: "Grand product launch events with media coverage and marketing",
    startingPrice: 800000,
    keywords: ["product", "launch", "corporate", "marketing", "brand"],
    city: "Delhi"
  },
  {
    eventName: "Fashion Show",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
    description: "Glamorous fashion shows with designers and models",
    startingPrice: 450000,
    keywords: ["fashion", "show", "designer", "models", "runway"],
    city: "Mumbai"
  },
  {
    eventName: "Food Festival",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
    description: "Delicious food festivals with diverse cuisines",
    startingPrice: 250000,
    keywords: ["food", "festival", "cuisine", "culinary", "tasting"],
    city: "Bangalore"
  },

  // Religious & Spiritual Events
  {
    eventName: "Religious Ceremony",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1578683010155-f49f17be12c6?w=400",
    description: "Traditional religious ceremonies and rituals",
    startingPrice: 70000,
    keywords: ["religious", "ceremony", "spiritual", "traditional", "ritual"],
    city: "Delhi"
  },
  {
    eventName: "Meditation Retreat",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    description: "Peaceful meditation retreats with wellness programs",
    startingPrice: 90000,
    keywords: ["meditation", "retreat", "wellness", "peace", "spiritual"],
    city: "Bangalore"
  },

  // Sports Events
  {
    eventName: "Sports Tournament",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    description: "Exciting sports tournaments and competitions",
    startingPrice: 150000,
    keywords: ["sports", "tournament", "competition", "athletics", "games"],
    city: "Mumbai"
  },
  {
    eventName: "Marathon Event",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1571738403167-8510c4b370d8?w=400",
    description: "Community marathon events for all fitness levels",
    startingPrice: 100000,
    keywords: ["marathon", "running", "fitness", "community", "race"],
    city: "Delhi"
  },

  // Educational Events
  {
    eventName: "Workshop",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400",
    description: "Educational workshops with hands-on learning",
    startingPrice: 60000,
    keywords: ["workshop", "education", "learning", "hands-on", "training"],
    city: "Bangalore"
  },
  {
    eventName: "Seminar",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400",
    description: "Informative seminars with expert speakers",
    startingPrice: 40000,
    keywords: ["seminar", "education", "learning", "speaker", "knowledge"],
    city: "Mumbai"
  }
];

async function seedExtendedEvents() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing events
    await EventType.deleteMany({});
    console.log('Cleared existing events');

    // Insert extended events
    await EventType.insertMany(extendedEvents);
    console.log(`${extendedEvents.length} extended events inserted successfully`);

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding extended events:', error);
    process.exit(1);
  }
}

seedExtendedEvents();
