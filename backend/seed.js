const mongoose = require('mongoose');
const EventType = require('./models/EventType');
require('dotenv').config();

const sampleEvents = [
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
    eventName: "Birthday Party",
    category: "Party",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400",
    description: "Fun-filled birthday parties for all ages with themes and entertainment",
    startingPrice: 75000,
    keywords: ["birthday", "party", "celebration", "cake", "fun", "kids"],
    city: "Mumbai"
  },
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
    eventName: "Live Concert",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
    description: "Live music concerts with artists and bands for memorable experiences",
    startingPrice: 500000,
    keywords: ["concert", "music", "live", "band", "artist", "show"],
    city: "Delhi"
  },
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
    eventName: "Anniversary Celebration",
    category: "Party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
    description: "Romantic anniversary celebrations with personalized touches",
    startingPrice: 120000,
    keywords: ["anniversary", "celebration", "romantic", "couple", "milestone"],
    city: "Mumbai"
  },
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
    eventName: "DJ Night Party",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1516450139917-9bb5e4b444c9?w=400",
    description: "High-energy DJ night parties with music and dance",
    startingPrice: 200000,
    keywords: ["dj", "party", "music", "dance", "night"],
    city: "Bangalore"
  },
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
    eventName: "Art Exhibition",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400",
    description: "Art exhibitions showcasing local and international artists",
    startingPrice: 180000,
    keywords: ["art", "exhibition", "gallery", "culture", "creative"],
    city: "Delhi"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await EventType.deleteMany({});
    console.log('Cleared existing events');

    // Insert sample data
    await EventType.insertMany(sampleEvents);
    console.log('Sample events inserted successfully');

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
