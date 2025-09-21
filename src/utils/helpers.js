

export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

export const calculateDiscount = (original, current) => {
  return Math.round(((original - current) / original) * 100);
};

export const filterProducts = (products, filters) => {
  let filtered = products;
  
  if (filters.selectedBrand) {
    filtered = filtered.filter(p => p.brand === filters.selectedBrand);
  }
  
  if (filters.selectedColor) {
    filtered = filtered.filter(p => p.colors.includes(filters.selectedColor));
  }
  
  if (filters.priceRange) {
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );
  }
  
  return filtered;
};