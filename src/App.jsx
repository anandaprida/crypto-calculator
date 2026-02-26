import React from 'react';
import CipherInterface from './components/CipherInterface';

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden px-4 md:px-6 py-4 selection:bg-black selection:text-white flex flex-col max-h-screen">
      <div className="max-w-7xl mx-auto w-full h-full flex flex-col gap-4">

        {/* Brutalist Header - Compact */}
        <header className="relative z-10 w-full flex justify-between items-center bg-white border-4 border-black p-3 md:p-4 neo-shadow shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight leading-none m-0">
              CALCULATOR <span className="text-[var(--color-neo-pink)]" style={{ textShadow: "2px 2px 0px #000" }}>CRYPTOGRAPHY</span>
            </h1>
            <p className="hidden md:block text-sm font-bold bg-[var(--color-neo-yellow)] px-2 py-1 border-2 border-black m-0">
              KRIPTOGRAFI B
            </p>
          </div>
          <div className="hidden lg:block text-sm font-bold bg-[var(--color-neo-blue)] px-2 py-1 border-2 border-black rotate-2">
            PRIDA
          </div>
        </header>

        {/* Main Interface */}
        <main className="relative z-10 flex-1 min-h-0">
          <CipherInterface />
        </main>

        {/* Compact Footer */}
        <footer className="border-4 border-black text-center bg-white neo-shadow p-2 mx-auto w-full md:w-auto shrink-0 flex items-center justify-center gap-4">
          <p className="font-bold text-xs uppercase hidden sm:block">
            BUILT WITH REACT & TAILWIND CSS
          </p>
          <p className="font-bold bg-black text-[#00ff00] px-2 py-1 uppercase tracking-widest text-xs neo-border m-0">
            VIGENERE / AFFINE / PLAYFAIR / HILL / ENIGMA
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
