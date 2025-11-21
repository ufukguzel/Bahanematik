import React from 'react';
import { ButtonProps } from '../types';

export const BigRedButton: React.FC<ButtonProps> = ({ onClick, isLoading }) => {
  return (
    <div className="relative flex items-center justify-center group">
      {/* Outer Glow Ring */}
      <div 
        className={`absolute rounded-full bg-red-600 blur-2xl opacity-20 transition-all duration-1000 
        ${isLoading ? 'w-72 h-72 animate-pulse' : 'w-64 h-64 group-hover:w-80 group-hover:h-80 group-hover:opacity-40'}`}
      ></div>

      {/* The Button */}
      <button
        onClick={onClick}
        disabled={isLoading}
        className={`
          relative w-56 h-56 md:w-64 md:h-64 rounded-full 
          bg-gradient-to-b from-red-500 to-red-800 
          text-white font-bold text-xl tracking-widest uppercase
          shadow-[0_10px_0_rgb(153,27,27),0_15px_20px_rgba(0,0,0,0.5),inset_0_2px_0_rgba(255,255,255,0.3)]
          transition-all duration-150 ease-out
          active:shadow-[0_0px_0_rgb(153,27,27),0_0px_0_rgba(0,0,0,0.0),inset_0_2px_0_rgba(255,255,255,0.3)]
          active:translate-y-[10px]
          disabled:opacity-80 disabled:cursor-not-allowed disabled:grayscale-[0.5]
          flex flex-col items-center justify-center
          z-10
          border-4 border-red-900
          ${!isLoading && 'animate-pulse-red hover:animate-none'}
        `}
      >
        {isLoading ? (
          <div className="flex flex-col items-center gap-2">
            <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-xs font-medium tracking-normal normal-case opacity-80">Yalan Düşünülüyor...</span>
          </div>
        ) : (
          <>
            <span className="drop-shadow-lg text-2xl md:text-3xl">KURTAR</span>
            <span className="text-xs mt-1 opacity-70 font-light tracking-widest">BENİ</span>
          </>
        )}
      </button>
    </div>
  );
};
