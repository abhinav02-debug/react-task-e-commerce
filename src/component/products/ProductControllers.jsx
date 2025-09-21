import React from 'react';
import { Grid, List } from 'lucide-react';
import { SORT_OPTIONS, SHOW_OPTIONS } from '../../utils/constants';

const ProductControls = ({ 
  productCount, 
  sortBy, 
  setSortBy, 
  showCount, 
  setShowCount, 
  viewMode, 
  setViewMode 
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-6">
        <span className="text-gray-600">{productCount} Items</span>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Sort By</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded px-3 py-1"
          >
            {SORT_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Show</span>
          <select 
            value={showCount}
            onChange={(e) => setShowCount(parseInt(e.target.value))}
            className="border rounded px-3 py-1"
          >
            {SHOW_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => setViewMode('grid')}
          className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          <Grid className="w-4 h-4" />
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          <List className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductControls;
