
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Logo from './Logo';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your inquiry has been sent to JMA MOTO. We'll contact you at ${formData.phone || formData.email} shortly.`);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
      <div className="text-center mb-16">
        <h2 className="text-sm font-black text-red-600 uppercase tracking-[0.3em] mb-4">Connect With Us</h2>
        <h3 className="text-4xl font-black text-gray-900 tracking-tighter uppercase sm:text-5xl italic">"Make It Happen"</h3>
        <p className="mt-4 text-gray-500 font-bold max-w-2xl mx-auto uppercase text-xs tracking-widest">Visit our showroom or send us a digital inquiry</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info Card */}
        <div className="bg-gray-900 text-white rounded-sm p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-10">
            <div className="flex items-center space-x-4 mb-8">
              <Logo className="h-16 w-16 bg-white rounded-full p-1" />
              <div>
                <h4 className="text-2xl font-black tracking-tighter">JMA <span className="text-red-600">MOTO</span></h4>
                <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Official Dealership</p>
              </div>
            </div>

            <div className="space-y-8">
              <a 
                href="https://maps.app.goo.gl/Q8w4p7yQQFmtRUXz8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start group cursor-pointer"
              >
                <div className="bg-red-600 p-3 rounded-sm mr-5 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-red-500 mb-1">Our Location</h4>
                  <p className="text-gray-100 font-bold text-lg leading-tight hover:text-red-300 transition-colors">
                    No. 2 Pag-asa 1 St., Bgy. Pag-asa 1,<br/>Imus, Philippines, 4103
                  </p>
                </div>
              </a>

              <div className="flex items-start group cursor-default">
                <div className="bg-red-600 p-3 rounded-sm mr-5 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-red-500 mb-1">Direct Line</h4>
                  <p className="text-gray-100 font-bold text-lg">0917 307 0518</p>
                </div>
              </div>

              <div className="flex items-start group cursor-default">
                <div className="bg-red-600 p-3 rounded-sm mr-5 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-red-500 mb-1">Showroom Hours</h4>
                  <p className="text-gray-100 font-bold">Mon - Sat: 8:30 AM - 6:00 PM</p>
                  <p className="text-red-400 font-bold">Sun: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Visual Accents */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-red-600 rounded-full opacity-10 filter blur-[100px]"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-red-600"></div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-sm shadow-xl border border-gray-100 p-8 md:p-12 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-black"></div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic mb-8">Send an Inquiry</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Customer Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 rounded-none border-b-2 border-gray-100 focus:border-red-600 transition-all outline-none font-bold text-gray-900 placeholder-gray-300"
                  placeholder="Ex: Juan Dela Cruz"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Contact Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 rounded-none border-b-2 border-gray-100 focus:border-red-600 transition-all outline-none font-bold text-gray-900 placeholder-gray-300"
                  placeholder="0917 XXX XXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-4 rounded-none border-b-2 border-gray-100 focus:border-red-600 transition-all outline-none font-bold text-gray-900 placeholder-gray-300"
                placeholder="juan@email.com"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-4 rounded-none border-b-2 border-gray-100 focus:border-red-600 transition-all outline-none font-bold text-gray-900 placeholder-gray-300 resize-none"
                placeholder="Which model are you interested in?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white font-black uppercase tracking-[0.3em] py-5 rounded-sm hover:bg-red-600 transition-all flex items-center justify-center shadow-xl hover:-translate-y-1"
            >
              Submit Inquiry
              <Send className="w-5 h-5 ml-3" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
