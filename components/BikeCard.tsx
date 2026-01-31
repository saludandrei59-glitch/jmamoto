import React from 'react';
import { Motorcycle } from '../types';
import { Info, Gauge } from 'lucide-react';

interface BikeCardProps {
  bike: Motorcycle;
  onClick: (bike: Motorcycle) => void;
}

const BikeCard: React.FC<BikeCardProps> = ({ bike, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
      onClick={() => onClick(bike)}
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={bike.image} 
          alt={bike.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {bike.expresswayLegal && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
            Expressway Legal
          </div>
        )}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
          <p className="text-white font-bold text-lg">{bike.brand}</p>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-tight">{bike.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{bike.category} • {bike.cc}cc</p>
          </div>
          <div className="text-right">
            <span className="block font-bold text-red-600 text-lg">₱{bike.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400">Cash Price</span>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600 border-t border-gray-100 pt-3">
          <div className="flex items-center">
            <Gauge className="w-4 h-4 mr-1 text-gray-400" />
            {bike.transmission}
          </div>
          <button className="text-red-600 font-medium hover:underline flex items-center">
            View Details <Info className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BikeCard;