
import React, { useState } from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-16 w-16" }) => {
  const [error, setError] = useState(false);

  // If the image file isn't found, we show a styled fallback that matches the brand colors
  if (error) {
    return (
      <div className={`${className} flex items-center justify-center rounded-full border-2 border-red-600 bg-white p-1 shadow-sm`}>
        <div className="text-center leading-none">
          <span className="block text-[10px] font-black text-gray-900 tracking-tighter">JMA</span>
          <span className="block text-[10px] font-black text-red-600 tracking-tighter">MOTO</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="./logo.png" 
        alt="JMA MOTO Logo" 
        className="h-full w-full object-contain"
        onError={() => setError(true)}
      />
    </div>
  );
};

export default Logo;
