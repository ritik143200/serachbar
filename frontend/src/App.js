import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import EventGrid from './components/EventGrid';
import LoadingSkeleton from './components/LoadingSkeleton';
import axios from 'axios';
import './App.css';

// Events Page Component
const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [selectedCity, setSelectedCity] = useState('Indore');
  const [selectedArea, setSelectedArea] = useState('all');
  const [hasSearched, setHasSearched] = useState(false);

  // API base URL
  const API_BASE_URL = 'http://localhost:5000/api/events';

  // Search function
  const searchEvents = async (query, budget, city, area) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (budget !== 'all') params.append('budget', budget);
      if (city !== 'all') params.append('city', city);
      if (area !== 'all') params.append('area', area);

      const response = await axios.get(`${API_BASE_URL}/search?${params}`);
      // console.log('API Response:', response.data); // Debug log
      setEvents(response.data.data || []);
      setHasSearched(true);
    } catch (error) {
      console.error('Error searching events:', error);
      setEvents([]);
      setHasSearched(true);
    } finally {
      setLoading(false);
    }
  };

  // Handle search submission
  const handleSearch = (query) => {
    setSearchQuery(query);
    searchEvents(query, selectedBudget, selectedCity, selectedArea);
  };

  // Handle filter changes
  const handleFilterChange = (budget, city, area) => {
    setSelectedBudget(budget);
    setSelectedCity(city);
    setSelectedArea(area);
    searchEvents(searchQuery, budget, city, area);
  };

  // Initial load of all events
  useEffect(() => {
    searchEvents('', 'all', 'Indore', 'all');
  }, []);

  return (
    <div className="events-page">
      {/* Header */}
      <header className="events-header">
        <div className="container">
          <h1 className="events-title">Find Your Perfect Event</h1>
          <p className="events-subtitle">Search from thousands of events across India</p>
        </div>
      </header>

      {/* Search Section */}
      <div className="container">
        <div className="search-section">
          <SearchBar onSearch={handleSearch} />
          <Filters 
            onFilterChange={handleFilterChange}
            selectedBudget={selectedBudget}
            selectedCity={selectedCity}
            selectedArea={selectedArea}
          />
        </div>

        {/* Results Section */}
        <div className="results-section">
          {loading ? (
            <LoadingSkeleton />
          ) : hasSearched ? (
            <>
              {events.length > 0 ? (
                <>
                  <div className="results-header">
                    <h2 className="results-title">
                      {events.length} Events Found
                    </h2>
                    {searchQuery && (
                      <p className="results-subtitle">
                        Showing results for "{searchQuery}"
                      </p>
                    )}
                  </div>
                  <EventGrid events={events} />
                </>
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="no-results-title">No events found</h3>
                  <p className="no-results-subtitle">
                    Try adjusting your search terms or filters
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="start-search">
              <h3 className="start-search-title">Start searching for events</h3>
              <p className="start-search-subtitle">
                Use the search bar above to find your perfect event
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
