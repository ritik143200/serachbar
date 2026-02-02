# Amazon-Style Event Search Feature

A MERN stack application that provides an Amazon-style event search experience with filtering capabilities.

## Tech Stack

- **Frontend**: React (functional components, hooks)
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Styling**: Tailwind CSS

## Features

- 🔍 Smart search with debouncing
- 🏙️ City-based filtering
- 💰 Budget range filtering
- 📱 Responsive design
- ⚡ Loading skeletons
- 🎯 Amazon-style UI/UX

## Project Structure

```
suggestion/
├── backend/
│   ├── models/
│   │   └── EventType.js          # Mongoose schema
│   ├── routes/
│   │   └── events.js             # API routes
│   ├── server.js                 # Express server
│   ├── seed.js                   # Sample data seeder
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── SearchBar.js       # Search with debounce
    │   │   ├── Filters.js        # Budget & city filters
    │   │   ├── EventCard.js      # Event display card
    │   │   ├── EventGrid.js      # Grid layout
    │   │   └── LoadingSkeleton.js # Loading state
    │   ├── App.js                 # Main app component
    │   └── index.js
    ├── package.json
    └── tailwind.config.js
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
- Create `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eventsearch
```

4. Start MongoDB (make sure it's running on your system)

5. Seed the database with sample data:
```bash
node seed.js
```

6. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Search Events
```
GET /api/events/search
```

Query Parameters:
- `q` (optional): Search text
- `budget` (optional): Budget range (50k-1l, 1l-3l, 3l-5l, 5l+)
- `city` (optional): City name

### Example API Response

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "eventName": "Wedding Ceremony",
      "category": "Wedding",
      "image": "https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=400",
      "description": "Complete wedding ceremony planning and execution with traditional and modern options",
      "startingPrice": 250000,
      "keywords": ["wedding", "marriage", "ceremony", "bride", "groom", "reception"],
      "city": "Delhi",
      "createdAt": "2023-09-06T10:30:00.000Z",
      "updatedAt": "2023-09-06T10:30:00.000Z"
    },
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
      "eventName": "Birthday Party",
      "category": "Party",
      "image": "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400",
      "description": "Fun-filled birthday parties for all ages with themes and entertainment",
      "startingPrice": 75000,
      "keywords": ["birthday", "party", "celebration", "cake", "fun", "kids"],
      "city": "Mumbai",
      "createdAt": "2023-09-06T10:30:00.000Z",
      "updatedAt": "2023-09-06T10:30:00.000Z"
    }
  ]
}
```

## Sample Events Available

1. **Wedding Ceremony** - Starting from ₹2.5L
2. **Birthday Party** - Starting from ₹75K
3. **Corporate Meeting** - Starting from ₹1.5L
4. **Live Concert** - Starting from ₹5L
5. **Tech Conference** - Starting from ₹3.5L
6. **Anniversary Celebration** - Starting from ₹1.2L
7. **Product Launch** - Starting from ₹8L
8. **DJ Night Party** - Starting from ₹2L
9. **Baby Shower** - Starting from ₹60K
10. **Art Exhibition** - Starting from ₹1.8L

## Features Explained

### Search Functionality
- **Debounced Search**: 500ms delay to prevent excessive API calls
- **Smart Search**: Searches across eventName, keywords, and description
- **Case-insensitive**: Search works regardless of letter case

### Filtering
- **Budget Ranges**: 
  - ₹50,000 - ₹1,00,000
  - ₹1,00,000 - ₹3,00,000
  - ₹3,00,000 - ₹5,00,000
  - ₹5,00,000+
- **Cities**: Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad, Pune

### UI Features
- **Amazon-style Grid**: Responsive card layout
- **Loading Skeletons**: Smooth loading experience
- **Empty States**: User-friendly messages when no results found
- **Hover Effects**: Interactive card animations
- **Responsive Design**: Works on mobile and desktop

## Development Notes

- The backend uses MongoDB text indexing for efficient search
- Frontend uses React hooks for state management
- Tailwind CSS provides responsive utility classes
- Axios handles API communication
- Components are modular and reusable

## Future Enhancements

- Add pagination for large result sets
- Implement user authentication
- Add vendor profiles and booking system
- Include event ratings and reviews
- Add advanced filtering options
- Implement search suggestions/autocomplete
