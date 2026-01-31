import React, { useState, useEffect } from 'react';
import { Motorcycle } from '../types';
import { X, Check, Calculator, AlertCircle } from 'lucide-react';

interface BikeModalProps {
  bike: Motorcycle;
  onClose: () => void;
}

const BikeModal: React.FC<BikeModalProps> = ({ bike, onClose }) => {
  // Calculator State
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(10); // Default 10%
  const [termYears, setTermYears] = useState<number>(3); // Default 3 years
  const interestRate = 0.04; // Monthly factor roughly 4% per annum flat rate simple approx for simple calc

  const minDP = bike.price * 0.10;
  const downPaymentAmount = bike.price * (downPaymentPercent / 100);
  const loanAmount = bike.price - downPaymentAmount;
  
  // Simple flat rate formula often used in PH simplified marketing
  // Monthly = (LoanAmount * (1 + (RatePerYear * Years))) / (Years * 12)
  // Let's use a simplified add-on rate factor: 1.2% per month
  const monthlyRate = 0.012; 
  const totalMonths = termYears * 12;
  const monthlyAmortization = (loanAmount + (loanAmount * monthlyRate * totalMonths)) / totalMonths;

  // Stop body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/10 hover:bg-black/20 rounded-full transition text-gray-800"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Image & Key Specs */}
        <div className="w-full md:w-1/2 bg-gray-50 p-6 sm:p-8 flex flex-col">
            <div className="aspect-w-4 aspect-h-3 mb-6 rounded-xl overflow-hidden shadow-md">
                 <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{bike.name}</h2>
            <p className="text-xl text-gray-500 mb-6">{bike.brand} • {bike.category}</p>

            <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <span className="block text-gray-400 text-xs uppercase">Engine</span>
                    <span className="font-semibold text-gray-800">{bike.cc}cc</span>
                </div>
                 <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <span className="block text-gray-400 text-xs uppercase">Transmission</span>
                    <span className="font-semibold text-gray-800">{bike.transmission}</span>
                </div>
                 <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <span className="block text-gray-400 text-xs uppercase">Fuel Tank</span>
                    <span className="font-semibold text-gray-800">{bike.fuelCapacity}</span>
                </div>
                 <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <span className="block text-gray-400 text-xs uppercase">Type</span>
                    <span className="font-semibold text-gray-800">{bike.engineType}</span>
                </div>
            </div>

            <div className="mt-auto">
                <h4 className="font-bold text-gray-900 mb-2">Key Features</h4>
                <ul className="space-y-1">
                    {bike.features.map((f, i) => (
                        <li key={i} className="flex items-center text-gray-600 text-sm">
                            <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {f}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Right Side: Details & Calculator */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col">
            <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                    Description
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">{bike.description}</p>
                {bike.expresswayLegal && (
                    <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-sm font-medium flex items-center">
                        <Check className="w-4 h-4 mr-2" />
                        LTO Approved for Expressways (NLEX/SLEX)
                    </div>
                )}
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 text-white mt-auto">
                <div className="flex items-center mb-4">
                    <Calculator className="w-5 h-5 text-red-500 mr-2" />
                    <h3 className="font-bold text-lg">Financing Calculator</h3>
                </div>

                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Cash Price</span>
                            <span className="font-bold">₱{bike.price.toLocaleString()}</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Downpayment ({downPaymentPercent}%)</label>
                        <input 
                            type="range" 
                            min="10" 
                            max="50" 
                            step="5"
                            value={downPaymentPercent}
                            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                        <div className="flex justify-between text-xs mt-1 text-gray-300">
                            <span>10%</span>
                            <span className="text-red-400 font-bold">₱{downPaymentAmount.toLocaleString()}</span>
                            <span>50%</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Terms (Years)</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3].map(year => (
                                <button
                                    key={year}
                                    onClick={() => setTermYears(year)}
                                    className={`py-2 text-sm rounded-md font-medium transition ${
                                        termYears === year 
                                        ? 'bg-red-600 text-white' 
                                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                                    }`}
                                >
                                    {year} Year{year > 1 ? 's' : ''}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-700">
                        <div className="flex justify-between items-end">
                            <span className="text-gray-400 text-sm mb-1">Est. Monthly</span>
                            <span className="text-3xl font-bold text-white">₱{Math.round(monthlyAmortization).toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                            *Approximation only. Subject to credit approval.
                        </p>
                    </div>

                    <button className="w-full bg-white text-gray-900 font-bold py-3 rounded-xl hover:bg-gray-100 transition mt-2">
                        Apply for Loan
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BikeModal;