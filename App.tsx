import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BikeGrid from './components/BikeGrid';
import BikeModal from './components/BikeModal';
import ChatAssistant from './components/ChatAssistant';
import Footer from './components/Footer';
import LoanCalculator from './components/LoanCalculator';
import ContactUs from './components/ContactUs';
import { MOTORCYCLES } from './data/motorcycles';
import { Motorcycle } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBikeClick = (bike: Motorcycle) => {
    setSelectedBike(bike);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={handleNavigate} activePage={activePage} />
      
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <Hero onShopNow={() => handleNavigate('inventory')} onCalculator={() => handleNavigate('financing')} />
            <div className="py-8 bg-white">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 mt-10">
                    <h2 className="text-3xl font-bold text-gray-900">Featured Motorcycles</h2>
                    <p className="text-gray-500 mt-2">Check out what's hot this month</p>
                 </div>
                 {/* Show just top 4 bikes for home */}
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOTORCYCLES.slice(0, 4).map(bike => (
                        <div key={bike.id} onClick={() => setSelectedBike(bike)}>
                             <div 
                                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group h-full"
                             >
                                <div className="h-48 overflow-hidden relative">
                                    <img src={bike.image} alt={bike.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-900">{bike.name}</h3>
                                    <p className="text-red-600 font-bold mt-1">₱{bike.price.toLocaleString()}</p>
                                </div>
                             </div>
                        </div>
                    ))}
                 </div>
                 
                 <div className="text-center mt-12">
                     <button 
                        onClick={() => handleNavigate('inventory')}
                        className="text-red-600 font-bold hover:text-red-800 transition"
                     >
                        View Full Inventory &rarr;
                     </button>
                 </div>
            </div>
            
            {/* Promo Section */}
            <div className="bg-gray-100 py-16">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-red-600 rounded-2xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                        <div className="relative z-10 md:w-1/2 text-white">
                            <h2 className="text-3xl font-bold mb-4">Zero Downpayment Promo!</h2>
                            <p className="text-red-100 mb-6 text-lg">
                                Get approved in as fast as 1 hour. Available for selected 125cc models this rainy season. Terms and conditions apply.
                            </p>
                            <button 
                                onClick={() => handleNavigate('financing')}
                                className="bg-white text-red-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition"
                            >
                                Apply Now
                            </button>
                        </div>
                        <div className="hidden md:block absolute right-0 bottom-0 opacity-20 transform translate-x-1/4 translate-y-1/4">
                             <img src="https://cdn-icons-png.flaticon.com/512/3097/3097022.png" className="w-96 h-96" alt="Icon" />
                        </div>
                    </div>
                 </div>
            </div>
          </>
        )}

        {/* Inventory Page */}
        {(activePage === 'inventory' || activePage === 'home') && (
            <div id="inventory-section" className={activePage === 'home' ? 'hidden' : 'block'}>
                <BikeGrid bikes={MOTORCYCLES} onBikeClick={handleBikeClick} />
            </div>
        )}
        
        {/* Financing Page */}
        {activePage === 'financing' && (
             <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold text-gray-900">Motorcycle Financing</h2>
                     <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                         We partner with Sumisho, Sb finance, Bank of Makati and reputable banks to provide you with the best rates. 
                         Calculate your estimated monthly amortization below.
                     </p>
                 </div>
                 <div className="max-w-4xl mx-auto">
                    <LoanCalculator />
                 </div>
             </div>
        )}
        
        {/* Contact Page */}
        {activePage === 'contact' && (
             <ContactUs />
        )}

      </main>

      <Footer onNavigate={handleNavigate} />
      <ChatAssistant />
      
      {selectedBike && (
        <BikeModal bike={selectedBike} onClose={() => setSelectedBike(null)} />
      )}
    </div>
  );
};

export default App;