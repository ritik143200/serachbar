import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [stats, setStats] = useState({
    totalEvents: 0,
    cities: 0,
    categories: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/events');
        const events = response.data.data;
        
        // Get 6 random events for featured section
        const shuffled = [...events].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 6);
        
        setFeaturedEvents(selected);
        
        // Calculate stats
        const uniqueCities = [...new Set(events.map(event => event.city))];
        const uniqueAreas = [...new Set(events.map(event => event.area))];
        
        setStats({
          totalEvents: events.length,
          cities: uniqueCities.length,
          areas: uniqueAreas.length
        });
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching events:', error);
        setLoading(false);
        
        // Fallback data
        setFeaturedEvents([
          {
            id: 1,
            eventName: "Grand Wedding Ceremony",
            category: "Wedding",
            image: "https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=600",
            startingPrice: 250000,
            city: "Delhi"
          },
          {
            id: 2,
            eventName: "Corporate Tech Summit",
            category: "Corporate",
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
            startingPrice: 350000,
            city: "Bangalore"
          },
          {
            id: 3,
            eventName: "Birthday Bash Party",
            category: "Party",
            image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600",
            startingPrice: 75000,
            city: "Mumbai"
          }
        ]);
        
        setStats({
          totalEvents: 20,
          cities: 1,
          areas: 20
        });
      }
    };

    fetchFeaturedEvents();
  }, []);

  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Find Your Perfect <span className="highlight">Event</span>
            </h1>
            <p className="hero-subtitle">
              Discover amazing events, weddings, parties, and corporate gatherings tailored to your needs
            </p>
            <div className="hero-buttons">
              <Link to="/events" className="btn btn-primary">
                Explore Events
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <img 
                src="https://images.unsplash.com/photo-1519223325566-3ad56cdb7a6a?w=500" 
                alt="Event" 
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.totalEvents}+</h3>
                <p className="stat-label">Events</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.cities}</h3>
                <p className="stat-label">Cities</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stats.areas}+</h3>
                <p className="stat-label">Areas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="featured-events">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Events</h2>
            <p className="section-subtitle">Handpicked events just for you</p>
          </div>
          {loading ? (
            <div className="loading-events grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="amazon-card bg-white p-4 border border-gray-200 rounded-lg">
                  <div className="flex flex-col">
                    {/* Skeleton Image */}
                    <div className="skeleton-image h-48 bg-gray-200 rounded-md mb-3"></div>
                    
                    {/* Skeleton Title */}
                    <div className="skeleton-title h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="skeleton-title h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    
                    {/* Skeleton Category */}
                    <div className="skeleton-category h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                    
                    {/* Skeleton Rating */}
                    <div className="skeleton-rating h-3 bg-gray-200 rounded w-1/3 mb-3"></div>
                    
                    {/* Skeleton Price */}
                    <div className="skeleton-price h-5 bg-gray-200 rounded w-1/2 mb-3"></div>
                    
                    {/* Skeleton Prime Badge */}
                    <div className="skeleton-prime h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
                    
                    {/* Skeleton Button */}
                    <div className="skeleton-button h-8 bg-gray-200 rounded mb-2"></div>
                    
                    {/* Skeleton Delivery */}
                    <div className="skeleton-delivery h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="events-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {featuredEvents.map((event) => (
                <div key={event._id || event.id} className="amazon-card bg-white p-4 border border-gray-200 rounded-lg hover:border-orange-400 hover:shadow-lg transition-all duration-200 cursor-pointer">
                  <div className="flex flex-col">
                    {/* Product Image */}
                    <div className="relative mb-3">
                      <img 
                        src={event.image} 
                        alt={event.eventName}
                        className="w-full h-48 object-cover rounded-md"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400';
                        }}
                      />
                      <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 text-xs font-bold rounded">
                        {event.area || 'Indore'}
                      </div>
                    </div>

                    {/* Product Title */}
                    <div className="mb-2">
                      <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
                        {event.eventName}
                      </h3>
                    </div>

                    {/* Category/Type */}
                    <div className="mb-2">
                      <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {event.category}
                      </span>
                    </div>

                    {/* Rating Stars */}
                    <div className="mb-2">
                      <div className="flex items-center">
                        <div className="flex text-yellow-400">
                          {[...Array(4)].map((_, i) => (
                            <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                            </svg>
                          ))}
                          <svg className="w-3 h-3 text-gray-300 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                          </svg>
                        </div>
                        <span className="text-xs text-gray-600 ml-1">(4.0)</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-3">
                      <span className="text-lg font-bold text-gray-900">
                        {formatPrice(event.startingPrice)}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">Starting from</span>
                    </div>

                    {/* Prime Badge */}
                    <div className="mb-3">
                      <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded font-bold">
                        Prime
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md">
                      Add to Cart
                    </button>

                    {/* Delivery Info */}
                    <div className="mt-2 text-xs text-gray-600">
                      <div className="flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.city} Delivery
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Plan Your Perfect Event?</h2>
            <p className="cta-subtitle">Join thousands of satisfied customers who found their dream events with us</p>
            <Link to="/events" className="btn btn-primary btn-large">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
