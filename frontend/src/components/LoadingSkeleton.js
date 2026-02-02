import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Image skeleton */}
          <div className="skeleton h-48 w-full"></div>
          
          {/* Content skeleton */}
          <div className="p-4">
            {/* Title skeleton */}
            <div className="skeleton h-6 w-3/4 mb-2 rounded"></div>
            
            {/* Description skeleton */}
            <div className="skeleton h-4 w-full mb-2 rounded"></div>
            <div className="skeleton h-4 w-5/6 mb-3 rounded"></div>
            
            {/* Location and price skeleton */}
            <div className="flex items-center justify-between mb-3">
              <div className="skeleton h-4 w-20 rounded"></div>
              <div className="skeleton h-4 w-16 rounded"></div>
            </div>
            
            {/* Button skeleton */}
            <div className="flex items-center justify-between">
              <div>
                <div className="skeleton h-3 w-16 mb-1 rounded"></div>
                <div className="skeleton h-6 w-20 rounded"></div>
              </div>
              <div className="skeleton h-10 w-24 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
