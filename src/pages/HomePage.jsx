


import React, { useState } from 'react';
import Header from '../component/common/Header.jsx';
import Footer from '../component/common/Footer.jsx';
import Sidebar from '../component/filters/Sidebar.jsx';
import HeroBanner from '../component/products/HeroBanner.jsx';
import ProductControls from '../component/products/ProductControllers.jsx';
import ProductGrid from '../component/products/ProductGrid.jsx';
import Pagination from '../component/ui/Pagination.jsx';
import { useCart } from '../hooks/useCart';
import { useFilters } from '../hooks/useFilters';
import { products } from '../data/products';

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('HOME');
  const [viewMode, setViewMode] = useState('grid');
  
  const cart = useCart();
  const filters = useFilters(products);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.cartCount}
        cartTotal={cart.cartTotal}
      />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          <Sidebar filters={filters} />

          <main className="flex-1">
            <HeroBanner />
            
            <ProductControls
              productCount={filters.filteredProducts.length}
              sortBy={filters.sortBy}
              setSortBy={filters.setSortBy}
              showCount={filters.showCount}
              setShowCount={filters.setShowCount}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />

            <ProductGrid
              products={filters.filteredProducts}
              showCount={filters.showCount}
              onAddToCart={cart.addToCart}
            />

            <Pagination
              currentPage={filters.currentPage}
              setCurrentPage={filters.setCurrentPage}
            />
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
