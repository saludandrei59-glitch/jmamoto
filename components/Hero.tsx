
import React from 'react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onCalculator: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow, onCalculator }) => {
  return (
    <div className="relative bg-gray-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-60"
          src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
          alt="Motorcycle on road"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>
      
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 lg:py-40">
        <div className="md:w-3/5">
          <h1 className="text-6xl font-black tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-9xl mb-4 italic uppercase">
            JMA <span className="text-red-600">MOTO</span>
          </h1>
          <h2 className="text-2xl font-bold text-red-500 uppercase tracking-[0.4em] mb-8 drop-shadow-lg">
            "Make It Happen"
          </h2>
          <p className="mt-6 max-w-xl text-lg text-gray-200 leading-relaxed font-medium">
            You never go wrong with quality branded scooters.
Get your Kymco, Honda, Yamaha, Hero scooters and motorcycles from JMA Moto.
Mga subok na brands na hindi ka bibiguin ngayong buwan ng mga puso.
Mas ginawa pang affordable mula sa mga promo mula sa JMA Moto.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-6">
            <button
              onClick={onShopNow}
              className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-sm font-black uppercase tracking-widest rounded-sm text-white bg-red-600 hover:bg-red-700 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              Browse Inventory
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
            <button
              onClick={onCalculator}
              className="inline-flex items-center justify-center px-10 py-4 border-2 border-white/20 text-sm font-black uppercase tracking-widest rounded-sm text-white hover:bg-white hover:text-black transition-all backdrop-blur-sm"
            >
              Monthly Calculator
            </button>
          </div>
        </div>
      </div>
      
      {/* Stats ticker */}
      <div className="absolute bottom-0 w-full bg-white text-black hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between text-[11px] font-black uppercase tracking-[0.2em]">
          <span className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span> Nationwide Delivery</span>
          <span className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span> 3 Years Service Warranty</span>
          <span className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span> Fast 1 Hour Approval</span>
          <span className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span> Imus, Cavite Showroom</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
