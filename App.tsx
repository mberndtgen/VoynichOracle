
import React, { useState, useEffect } from 'react';
import ApiKeySelector from './components/ApiKeySelector';
import Generator from './components/Generator';

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const exists = await window.aistudio.hasSelectedApiKey();
      setHasKey(exists);
    };
    checkKey();
  }, []);

  const handleKeySelected = () => {
    setHasKey(true);
  };

  if (hasKey === null) return null;

  return (
    <div className="min-h-screen pb-20">
      {!hasKey && <ApiKeySelector onKeySelected={handleKeySelected} />}
      <header className="pt-12 pb-8 px-4 text-center border-b-2 border-[#2c1810]/10 mb-8">
        <h1 
          className="text-5xl md:text-7xl mb-4 text-[#2c1810] tracking-tighter" 
          style={{ fontFamily: 'IM Fell English SC' }}
        >
          The Voynich Oracle
        </h1>
        <p className="text-xl italic text-[#5d4037] max-w-2xl mx-auto font-light">
          "Unveiling the cryptic truths of the future through the ink and vellum of the past."
        </p>
      </header>
      
      <main className="container mx-auto max-w-4xl px-4">
        <Generator onAuthError={() => setHasKey(false)} />
      </main>

      <footer className="mt-20 py-8 text-center text-[#2c1810]/40 text-sm italic">
        Powered by Gemini 3 Pro & The Mysterious MS 408
      </footer>
    </div>
  );
};

export default App;
