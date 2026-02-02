const mongoose = require('mongoose');
const Location = require('./models/Location');
require('dotenv').config();

const indoreLocations = [
  {
    city: "Indore",
    area: "Vijay Nagar",
    keywords: ["vijay", "scheme 54", "scheme 74", "vijay nagar", "vn"]
  },
  {
    city: "Indore",
    area: "Palasia",
    keywords: ["palasia", "palasia chowk", "palasia square"]
  },
  {
    city: "Indore",
    area: "Bhawarkua",
    keywords: ["bhawarkua", "bhawar kua", "bvk"]
  },
  {
    city: "Indore",
    area: "Geeta Bhawan",
    keywords: ["geeta bhawan", "geeta", "gb road"]
  },
  {
    city: "Indore",
    area: "MG Road",
    keywords: ["mg road", "mahatma gandhi road", "mg"]
  },
  {
    city: "Indore",
    area: "Sapna Sangeeta",
    keywords: ["sapna sangeeta", "sapna", "sangeeta"]
  },
  {
    city: "Indore",
    area: "Rajwada",
    keywords: ["rajwada", "rajwada palace", "old city"]
  },
  {
    city: "Indore",
    area: "Sarafa",
    keywords: ["sarafa", "sarafa market", "jewelry market"]
  },
  {
    city: "Indore",
    area: "Khatiwala Tank",
    keywords: ["khatiwala", "tank", "kt"]
  },
  {
    city: "Indore",
    area: "Navlakha",
    keywords: ["navlakha", "navlakha bus stand"]
  },
  {
    city: "Indore",
    area: "LIG Colony",
    keywords: ["lig", "lig colony", "lig area"]
  },
  {
    city: "Indore",
    area: "HIG Colony",
    keywords: ["hig", "hig colony", "hig area"]
  },
  {
    city: "Indore",
    area: "Malviya Nagar",
    keywords: ["malviya", "malviya nagar", "mn"]
  },
  {
    city: "Indore",
    area: "Annapurna",
    keywords: ["annapurna", "annapurna road"]
  },
  {
    city: "Indore",
    area: "Rau",
    keywords: ["rau", "rau road", "rau circle"]
  },
  {
    city: "Indore",
    area: "Pardesipura",
    keywords: ["pardesipura", "pardesi"]
  },
  {
    city: "Indore",
    area: "Banganga",
    keywords: ["banganga", "banganaga"]
  },
  {
    city: "Indore",
    area: "Indraprastha Tower",
    keywords: ["indraprastha", "tower", "ip tower"]
  },
  {
    city: "Indore",
    area: "Chhoti Gwaltoli",
    keywords: ["chhoti", "gwaltoli", "cg"]
  },
  {
    city: "Indore",
    area: "Badi Gwaltoli",
    keywords: ["badi", "gwaltoli", "bg"]
  },
  {
    city: "Indore",
    area: "Musakhedi",
    keywords: ["musakhedi", "musakheri"]
  },
  {
    city: "Indore",
    area: "RNT Marg",
    keywords: ["rnt", "rnt marg", "ramnath"]
  },
  {
    city: "Indore",
    area: "Yeshwant Road",
    keywords: ["yeshwant", "yashwant", "yr"]
  },
  {
    city: "Indore",
    area: "Bhandara Road",
    keywords: ["bhandara", "bhandara road"]
  },
  {
    city: "Indore",
    area: "Mhow Naka",
    keywords: ["mhow", "mhow naka", "mhow chowk"]
  }
];

async function seedLocations() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing locations
    await Location.deleteMany({});
    console.log('Cleared existing locations');

    // Insert Indore locations
    await Location.insertMany(indoreLocations);
    console.log('Indore locations seeded successfully');

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding locations:', error);
    process.exit(1);
  }
}

seedLocations();
