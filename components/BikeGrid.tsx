import React, { useState, useMemo } from 'react';
import { Motorcycle, BikeCategory } from '../types';
import BikeCard from './BikeCard';
import { Search, Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface BikeGridProps {
  bikes: Motorcycle[];
  onBikeClick: (bike: Motorcycle) => void;
}

const BikeGrid: React.FC<BikeGridProps> = ({ bikes, onBikeClick }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'none'>('none');
  const [priceRange, setPriceRange] = useState<{min: number, max: number}>({ min: 0, max: 1000000 });
  const [showFilters, setShowFilters] = useState(false);

  const filteredBikes = useMemo(() => {
    let result = bikes.filter(bike => {
      const matchesCategory = filterCategory === 'All' || bike.category === filterCategory;
      const matchesSearch = bike.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            bike.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = bike.price >= priceRange.min && bike.price <= priceRange.max;
      
      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [bikes, filterCategory, searchTerm, sortOrder, priceRange]);

  const categories = ['All', ...Object.values(BikeCategory)];

  return (
    <div id="inventory" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col mb-8 gap-6">
        <div className="md:flex md:items-end md:justify-between">
            <div>
            <h2 className="text-3xl font-bold text-gray-900">Current Inventory</h2>
            <p className="text-gray-500 mt-2">Find your perfect ride among our premium selection.</p>
            </div>
            
            <button 
                onClick={() => setShowFilters(!showFilters)}
                className="mt-4 md:mt-0 flex items-center text-sm font-medium text-gray-600 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 md:hidden"
            >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters & Sort
            </button>
        </div>
        
        {/* Search & Filter Controls */}
        <div className={`flex flex-col lg:flex-row gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm ${showFilters ? 'block' : 'hidden md:flex'}`}>
          {/* Search */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input 
              type="text" 
              placeholder="Search brand or model..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full text-sm"
            />
          </div>

          {/* Price Range */}
          <div className="flex items-center space-x-2">
             <div className="relative">
                 <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs">₱</span>
                 <input 
                    type="number" 
                    placeholder="Min Price"
                    onChange={(e) => setPriceRange(prev => ({...prev, min: Number(e.target.value) || 0}))}
                    className="pl-6 w-28 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500"
                 />
             </div>
             <span className="text-gray-400">-</span>
             <div className="relative">
                 <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs">₱</span>
                 <input 
                    type="number" 
                    placeholder="Max Price"
                    onChange={(e) => setPriceRange(prev => ({...prev, max: Number(e.target.value) || 1000000}))}
                    className="pl-6 w-28 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500"
                 />
             </div>
          </div>

          {/* Sort */}
          <div className="relative min-w-[160px]">
             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                 <ArrowUpDown className="w-4 h-4 text-gray-400" />
             </div>
             <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="pl-10 w-full py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 appearance-none bg-white"
             >
                 <option value="none">Sort by: Default</option>
                 <option value="asc">Price: Low to High</option>
                 <option value="desc">Price: High to Low</option>
             </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  filterCategory === cat 
                    ? 'bg-red-600 text-white shadow-md' 
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
        </div>
      </div>

      {filteredBikes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBikes.map(bike => (
            <BikeCard key={bike.id} bike={bike} onClick={onBikeClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
            <Filter className="mx-auto h-12 w-12 text-gray-300" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No motorcycles found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
            <button 
                onClick={() => {
                    setFilterCategory('All'); 
                    setSearchTerm('');
                    setPriceRange({min: 0, max: 1000000});
                    setSortOrder('none');
                }}
                className="mt-6 text-red-600 hover:text-red-500 font-medium text-sm"
            >
                Clear all filters
            </button>
        </div>
      )}
    </div>
  );
};

export default BikeGrid;