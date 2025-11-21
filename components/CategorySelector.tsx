import React from 'react';
import { ExcuseCategory, CategorySelectorProps } from '../types';

export const CategorySelector: React.FC<CategorySelectorProps> = ({ selected, onSelect, disabled }) => {
  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-xs z-20">
      <label className="text-gray-500 text-xs uppercase tracking-widest font-bold">Senaryo Seçimi</label>
      <div className="relative w-full">
        <select
          value={selected}
          onChange={(e) => onSelect(e.target.value as ExcuseCategory)}
          disabled={disabled}
          className="w-full appearance-none bg-gray-900 border border-gray-700 text-gray-200 py-3 px-4 pr-8 rounded-lg focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-colors cursor-pointer text-center text-sm md:text-base font-medium shadow-xl"
        >
          {Object.values(ExcuseCategory).map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
