import { useState, useMemo } from 'react';
import { filterProducts } from '../utils/helpers';

export const useFilters = (products) => {
  const [sortBy, setSortBy] = useState('Name');
  const [showCount, setShowCount] = useState(12);
  const [priceRange, setPriceRange] = useState([13.99, 25.99]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return filterProducts(products, {
      selectedBrand,
      selectedColor,
      priceRange
    });
  }, [products, selectedBrand, selectedColor, priceRange]);

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'Price':
        return sorted.sort((a, b) => a.price - b.price);
      case 'Rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'Name':
      default:
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [filteredProducts, sortBy]);

  return {
    filteredProducts: sortedProducts,
    sortBy,
    setSortBy,
    showCount,
    setShowCount,
    priceRange,
    setPriceRange,
    selectedColor,
    setSelectedColor,
    selectedBrand,
    setSelectedBrand,
    currentPage,
    setCurrentPage
  };
};
