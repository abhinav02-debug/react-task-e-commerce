

import React from 'react';
import StarRating from '../common/starRating.jsx';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border">
      <div className="relative">
        {product.isHot && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded z-10">
            HOT
          </span>
        )}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-800 mb-2">{product.name}</h3>
        <StarRating rating={product.rating} />
        <div className="flex items-center gap-2 mt-2">
          <span className="text-blue-500 font-semibold">${product.price}</span>
          <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
          <span className="text-red-500 text-sm">{product.discount}% OFF</span>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full mt-3 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
