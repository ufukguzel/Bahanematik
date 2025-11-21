import React, { useState } from 'react';
import { BigRedButton } from './components/BigRedButton';
import { DramaticText } from './components/DramaticText';
import { CategorySelector } from './components/CategorySelector';
import { generateExcuse } from './services/geminiService';
import { ExcuseCategory } from './types';

const App: React.FC = () => {
  const [excuse, setExcuse] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [category, setCategory] = useState<ExcuseCategory>(ExcuseCategory.GENERAL);

  const handleGenerate = async () => {
    if (loading) return;

    setLoading(true);
    setExcuse(null); // Clear previous excuse to trigger animation nicely
    
    // Artificial delay for dramatic tension if the API is too fast
    const minDelayPromise = new Promise(resolve => setTimeout(resolve, 1500));
    const apiPromise = generateExcuse(category);

    const [_, generatedText] = await Promise.all([minDelayPromise, apiPromise]);

    setExcuse(generatedText);
    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-hidden relative flex flex-col">
      
      {/* Dramatic Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black z-0"></div>
      
      {/* Subtle Fog/Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 z-0 pointer-events-none"></div>

      {/* Main Content Container */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-between py-12 px-4 max-w-2xl mx-auto w-full h-full">
        
        {/* Header */}
        <header className="text-center mt-4 mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-600 dramatic-font">
            BAHANE MATİK
          </h1>
          <p className="text-red-500 text-xs md:text-sm tracking-[0.5em] mt-2 uppercase opacity-80">
            Acil Durum Kurtarma Sistemi
          </p>
        </header>

        {/* Dynamic Result Area */}
        <div className="w-full mb-8 min-h-[140px] flex items-center justify-center">
          <DramaticText text={excuse} />
        </div>

        {/* The Action Area */}
        <div className="flex flex-col items-center gap-12 mb-12 w-full">
           {/* Controls */}
           <CategorySelector 
            selected={category} 
            onSelect={setCategory} 
            disabled={loading} 
          />
          
          {/* THE BUTTON */}
          <BigRedButton onClick={handleGenerate} isLoading={loading} />
          
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-700 text-xs mt-auto pb-4">
          <p>Powered by Google Gemini 2.5 Flash</p>
          <p className="opacity-50 mt-1">Yalan söylemek kötüdür, ama bazen gereklidir.</p>
        </footer>

      </main>
    </div>
  );
};

export default App;
