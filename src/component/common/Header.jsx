
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { NAVIGATION_TABS } from '../../utils/constants';

const Header = ({ activeTab, setActiveTab, cartCount, cartTotal }) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">E</span>
            </div>
            <span className="font-bold text-xl">E-Comm</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {NAVIGATION_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-medium ${
                  activeTab === tab ? 'text-blue-500' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span className="text-gray-600">Items</span>
              <span className="font-semibold">${cartTotal.toFixed(2)}</span>
              <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                {cartCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;