
import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'financing', label: 'Financing' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Section */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer py-1"
            onClick={() => handleNav('home')}
          >
            <Logo className="h-24 w-24 sm:h-28 sm:w-28" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`${
                  activePage === item.id 
                    ? 'text-red-600 border-b-2 border-red-600' 
                    : 'text-gray-500 hover:text-red-600'
                } px-1 py-2 text-sm font-bold uppercase tracking-wider transition-colors duration-200`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex flex-col items-end leading-none">
              <span className="text-[10px] text-gray-400 font-bold uppercase mb-1">Inquiry Hotline</span>
              <div className="flex items-center text-gray-900 font-bold">
                <Phone className="h-3 w-3 mr-1 text-red-600" />
                <span>0917 307 0518</span>
              </div>
            </div>
            <button 
              onClick={() => handleNav('inventory')}
              className="bg-black text-white px-6 py-2.5 rounded-sm font-bold text-sm hover:bg-red-600 transition-all shadow-lg uppercase tracking-widest"
            >
              Ride Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`${
                  activePage === item.id 
                    ? 'bg-red-50 text-red-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                } block w-full text-left px-4 py-4 rounded-md text-sm font-bold uppercase tracking-widest`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-100 mt-2 px-4 pb-4">
               <button 
                onClick={() => handleNav('inventory')}
                className="w-full bg-red-600 text-white py-3 rounded font-bold uppercase tracking-widest text-sm"
              >
                View Inventory
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
