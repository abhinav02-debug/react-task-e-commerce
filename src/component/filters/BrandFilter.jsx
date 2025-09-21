

import React from 'react';
import { brands } from '../../data/brands';

const BrandFilter = ({ selectedBrand, setSelectedBrand }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6">
      <h3 className="font-semibold mb-4">BRAND</h3>
      <div className="space-y-3">
        {brands.map((brand, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <button
              onClick={() => setSelectedBrand(selectedBrand === brand.name ? null : brand.name)}
              className={`text-sm ${
                brand.active || selectedBrand === brand.name ? 'text-blue-500' : 'text-gray-600'
              }`}
            >
              {brand.name}
            </button>
            <span className="text-gray-400 text-sm">{brand.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandFilter;