import React from 'react';

const EventCard = ({ event }) => {
  const formatPrice = (price) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  if (!event) {
    return null;
  }

  return (
    <div className="amazon-card bg-white p-4 border border-gray-200 rounded-lg hover:border-orange-400 hover:shadow-lg transition-all duration-200 cursor-pointer">
      <div className="flex flex-col">
        {/* Product Image */}
        <div className="relative mb-3">
          <img
            src={event.image || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600'}
            alt={event.eventName || 'Event'}
            className="w-full h-48 object-cover rounded-md"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600';
            }}
          />
          <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 text-xs font-bold rounded">
            {event.area || 'Indore'}
          </div>
        </div>

        {/* Product Title */}
        <div className="mb-2">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
            {event.eventName || 'Event Name'}
          </h3>
        </div>

        {/* Category/Type */}
        <div className="mb-2">
          <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
            {event.category || 'Event'}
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
            {formatPrice(event.startingPrice || 0)}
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
            {event.area || 'Indore'} Delivery
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
