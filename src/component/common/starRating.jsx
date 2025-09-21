

import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, size = 4 }) => (
  <div className="flex">
    {[1,2,3,4,5].map(star => (
      <Star 
        key={star}
        className={`w-${size} h-${size} ${
          star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))}
  </div>
);

export default StarRating;
