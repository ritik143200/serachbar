import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [showLoadingLine, setShowLoadingLine] = useState(false);
  
  const searchRef = useRef(null);
  const API_BASE_URL = 'http://localhost:5000/api/events';

  // Debounce function to delay search execution
  const debounce = useCallback((func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }, []);

  // Create debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => {
      onSearch(query);
    }, 500),
    [onSearch, debounce]
  );

  // Fetch suggestions from API
  const fetchSuggestions = useCallback(async (query) => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      setShowLoadingLine(false);
      return;
    }

    setLoadingSuggestions(true);
    setShowLoadingLine(true);
    
    // Add a small delay to ensure the loading line is visible
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const startTime = Date.now();
    
    try {
      const response = await axios.get(`${API_BASE_URL}/suggestions?q=${encodeURIComponent(query)}`);
      setSuggestions(response.data.data);
      setShowSuggestions(true);
      setSelectedSuggestionIndex(-1);
      
      // Calculate how long the API took to respond
      const responseTime = Date.now() - startTime;
      
      // Show loading line for at least 800ms more (total ~1 second)
      const minShowTime = 800; 
      const remainingTime = Math.max(0, minShowTime - responseTime);
      
      setTimeout(() => {
        setShowLoadingLine(false);
      }, remainingTime);
      
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
      setTimeout(() => {
        setShowLoadingLine(false);
      }, 800);
    } finally {
      setLoadingSuggestions(false);
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
    fetchSuggestions(value);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          handleSuggestionClick(suggestions[selectedSuggestionIndex]);
        } else {
          setShowSuggestions(false);
          onSearch(searchTerm);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        break;
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearch(searchTerm);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-select suggestion when using arrow keys
  useEffect(() => {
    if (selectedSuggestionIndex >= 0 && suggestions[selectedSuggestionIndex]) {
      setSearchTerm(suggestions[selectedSuggestionIndex]);
    }
  }, [selectedSuggestionIndex, suggestions]);

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="relative" ref={searchRef}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) setShowSuggestions(true);
          }}
          placeholder="Search for events like Wedding, Birthday Party, Corporate Event..."
          className="search-input w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
        />
        <button
          type="submit"
          className="absolute inset-y-0 right-0 px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
        >
          Search
        </button>

        {/* Loading Line Animation */}
        {showLoadingLine && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-lg">
            <div 
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-400/20 to-blue-600/40"
              style={{
                animation: 'fillTopToBottom 1s ease-in-out forwards'
              }}
            />
          </div>
        )}

        {/* Suggestions Dropdown */}
        {showSuggestions && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {loadingSuggestions ? (
              <div className="px-4 py-3 text-gray-500 text-sm">
                Loading suggestions...
              </div>
            ) : suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`px-4 py-3 cursor-pointer text-sm border-b border-gray-100 last:border-b-0 transition-colors duration-150 ${
                    index === selectedSuggestionIndex
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-2 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    {suggestion}
                  </div>
                </div>
              ))
            ) : searchTerm.length >= 2 ? (
              <div className="px-4 py-3 text-gray-500 text-sm">
                No suggestions found
              </div>
            ) : null}
          </div>
        )}
      </div>
      <p className="mt-2 text-sm text-gray-600">
        Try searching for: Wedding, Birthday, Corporate, Concert, Conference
      </p>
    </form>
  );
};

export default SearchBar;
