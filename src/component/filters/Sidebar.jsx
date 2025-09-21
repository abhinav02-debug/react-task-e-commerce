

import React from 'react';
import { categories } from '../../data/categories';
import PriceFilter from './PriceFilter';
import ColorFilter from './ColorFilter';
import BrandFilter from './BrandFilter';

const Sidebar = ({ filters }) => {
  const {
    priceRange,
    setPriceRange,
    selectedColor,
    setSelectedColor,
    selectedBrand,
    setSelectedBrand
  } = filters;

  return (
    <aside className="w-64 flex-shrink-0">
      {/* Hot Deals */}
      <div className="bg-white rounded-lg p-4 mb-6">
        <h3 className="font-semibold mb-4">Hot Deals</h3>
        <div className="space-y-3">
          {categories.map((cat, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className={`text-sm ${cat.active ? 'text-blue-500' : 'text-gray-600'}`}>
                {cat.name}
              </span>
              <span className="text-gray-400 text-sm">{cat.count}</span>
            </div>
          ))}
        </div>
      </div>

      <PriceFilter priceRange={priceRange} setPriceRange={setPriceRange} />
      <ColorFilter selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
      <BrandFilter selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
    </aside>
  );
};

export default Sidebar;