
import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <div className="mb-6">
              <Logo className="h-28 w-28" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
              Your premier destination for high-quality motorcycles in Cavite. Experience the thrill of the ride with JMA MOTO.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-600 hover:border-red-600 transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-600 hover:border-red-600 transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-600 hover:border-red-600 transition"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-gray-400">Navigate</h3>
            <ul className="space-y-3 text-gray-900 font-bold text-sm">
              <li><button onClick={() => onNavigate('inventory')} className="hover:text-red-600 transition">Inventory</button></li>
              <li><button onClick={() => onNavigate('financing')} className="hover:text-red-600 transition">Financing</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-red-600 transition">Contact Us</button></li>
              <li><a href="#" className="hover:text-red-600 transition">Latest Promos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-gray-400">Showroom</h3>
             <ul className="space-y-4 text-sm font-bold">
               <li className="flex items-start">
                 <MapPin className="w-5 h-5 mr-3 text-red-600 flex-shrink-0" />
                 <a 
                   href="https://maps.app.goo.gl/Q8w4p7yQQFmtRUXz8" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-gray-900 hover:text-red-600 transition"
                 >
                   No. 2 Pag-asa 1 St., Bgy. Pag-asa 1,<br/>Imus, Philippines, 4103
                 </a>
               </li>
               <li className="flex items-center">
                 <Phone className="w-5 h-5 mr-3 text-red-600 flex-shrink-0" />
                 <span className="text-gray-900">0917 307 0518</span>
               </li>
               <li className="flex items-center">
                 <Mail className="w-5 h-5 mr-3 text-red-600 flex-shrink-0" />
                 <span className="text-gray-900">sales@jmamoto.ph</span>
               </li>
             </ul>
          </div>

          {/* Opening Hours */}
           <div>
             <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-gray-400">Business Hours</h3>
             <ul className="space-y-3 text-sm font-bold">
               <li className="flex justify-between border-b border-gray-100 pb-2">
                 <span className="text-gray-500">Mon - Sat</span>
                 <span>8:30 AM - 6:00 PM</span>
               </li>
               <li className="flex justify-between text-red-600">
                 <span className="text-red-400">Sunday</span>
                 <span>9:00 AM - 4:00 PM</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <p>&copy; 2025 JMA MOTO. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-red-600">Privacy Policy</a>
            <a href="#" className="hover:text-red-600">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
