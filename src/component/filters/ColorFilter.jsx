

import React from 'react';
import { COLORS } from '../../utils/constants';

const ColorFilter = ({ selectedColor, setSelectedColor }) => {
  return (
    <div className="bg-white rounded-lg p-4 mb-6">
      <h3 className="font-semibold mb-4">COLOR</h3>
      <div className="grid grid-cols-6 gap-2">
        {COLORS.map((color, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedColor(selectedColor === color ? null : color)}
            className={`w-8 h-8 rounded-full border-2 ${
              selectedColor === color ? 'border-gray-800' : 'border-gray-300'
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorFilter;