import React from 'react';

const Filters = ({ onFilterChange, selectedBudget, selectedCity, selectedArea }) => {
  const budgetOptions = [
    { value: 'all', label: 'All Budgets' },
    { value: '50k-1l', label: '₹50,000 - ₹1,00,000' },
    { value: '1l-3l', label: '₹1,00,000 - ₹3,00,000' },
    { value: '3l-5l', label: '₹3,00,000 - ₹5,00,000' },
    { value: '5l+', label: '₹5,00,000+' }
  ];

  const cityOptions = [
    { value: 'Indore', label: 'Indore' }
  ];

  const areaOptions = [
    { value: 'all', label: 'All Areas' },
    { value: 'Vijay Nagar', label: 'Vijay Nagar' },
    { value: 'Palasia', label: 'Palasia' },
    { value: 'Bhawarkua', label: 'Bhawarkua' },
    { value: 'Geeta Bhawan', label: 'Geeta Bhawan' },
    { value: 'MG Road', label: 'MG Road' },
    { value: 'Sapna Sangeeta', label: 'Sapna Sangeeta' },
    { value: 'Rajwada', label: 'Rajwada' },
    { value: 'Sarafa', label: 'Sarafa' },
    { value: 'Khatiwala Tank', label: 'Khatiwala Tank' },
    { value: 'Navlakha', label: 'Navlakha' },
    { value: 'LIG Colony', label: 'LIG Colony' },
    { value: 'HIG Colony', label: 'HIG Colony' },
    { value: 'Malviya Nagar', label: 'Malviya Nagar' },
    { value: 'Annapurna', label: 'Annapurna' },
    { value: 'Rau', label: 'Rau' },
    { value: 'Pardesipura', label: 'Pardesipura' },
    { value: 'Banganga', label: 'Banganga' },
    { value: 'RNT Marg', label: 'RNT Marg' },
    { value: 'Yeshwant Road', label: 'Yeshwant Road' },
    { value: 'Bhandara Road', label: 'Bhandara Road' },
    { value: 'Mhow Naka', label: 'Mhow Naka' }
  ];

  const handleBudgetChange = (e) => {
    onFilterChange(e.target.value, selectedCity, selectedArea);
  };

  const handleCityChange = (e) => {
    onFilterChange(selectedBudget, e.target.value, selectedArea);
  };

  const handleAreaChange = (e) => {
    onFilterChange(selectedBudget, selectedCity, e.target.value);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label htmlFor="budget-filter" className="block text-sm font-medium text-gray-700 mb-2">
          Budget Range
        </label>
        <select
          id="budget-filter"
          value={selectedBudget}
          onChange={handleBudgetChange}
          className="filter-select w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
        >
          {budgetOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="city-filter" className="block text-sm font-medium text-gray-700 mb-2">
          City
        </label>
        <select
          id="city-filter"
          value={selectedCity}
          onChange={handleCityChange}
          className="filter-select w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
        >
          {cityOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="area-filter" className="block text-sm font-medium text-gray-700 mb-2">
          Area
        </label>
        <select
          id="area-filter"
          value={selectedArea}
          onChange={handleAreaChange}
          className="filter-select w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
        >
          {areaOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
