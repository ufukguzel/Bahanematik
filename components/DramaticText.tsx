import React, { useEffect, useState } from 'react';

interface DramaticTextProps {
  text: string | null;
}

export const DramaticText: React.FC<DramaticTextProps> = ({ text }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (text) {
      setVisible(false);
      // Small delay to trigger fade in animation
      const timer = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, [text]);

  if (!text) {
    return (
      <div className="h-48 flex items-center justify-center text-gray-600 italic opacity-50 text-center px-6">
        "Butona bas ve kaderini değiştir..."
      </div>
    );
  }

  return (
    <div className={`
      relative min-h-[12rem] flex flex-col items-center justify-center p-8 
      transition-all duration-1000 ease-out transform
      ${visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}
    `}>
      <div className="absolute top-0 left-0 text-6xl text-red-900 opacity-30 dramatic-font font-bold">“</div>
      
      <p className="text-xl md:text-3xl text-center leading-relaxed dramatic-font text-gray-100 drop-shadow-md">
        {text}
      </p>
      
      <div className="absolute bottom-0 right-0 text-6xl text-red-900 opacity-30 dramatic-font font-bold rotate-180">“</div>
      
      {/* Decorative Line */}
      <div className={`
        w-24 h-1 bg-gradient-to-r from-transparent via-red-800 to-transparent mt-6
        transition-all duration-1000 delay-500
        ${visible ? 'opacity-100 w-24' : 'opacity-0 w-0'}
      `}></div>
    </div>
  );
};
