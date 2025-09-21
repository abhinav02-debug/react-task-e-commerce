

import React from 'react';

const PriceFilter = ({ priceRange, setPriceRange }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6">
      <h3 className="font-semibold mb-4">PRICES</h3>
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Range:</span>
          <span>${priceRange[0]} - ${priceRange[1]}</span>
        </div>
        <input 
          type="range" 
          min="10" 
          max="500" 
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default PriceFilter;