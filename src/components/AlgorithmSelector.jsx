import React from 'react';

const AlgorithmSelector = ({ selectedAlgorithm, setSelectedAlgorithm }) => {
    const algorithms = [
        { id: 'vigenere', name: 'Vigenere Cipher' },
        { id: 'affine', name: 'Affine Cipher' },
        { id: 'playfair', name: 'Playfair Cipher' },
        { id: 'hill', name: 'Hill Cipher' },
        { id: 'enigma', name: 'Enigma Cipher' },
    ];

    return (
        <div className="mb-8">
            <label className="block text-xl font-bold text-black mb-3 uppercase tracking-wider">
                SELECT CIPHER ↘
            </label>
            <div className="relative">
                <select
                    value={selectedAlgorithm}
                    onChange={(e) => setSelectedAlgorithm(e.target.value)}
                    className="w-full appearance-none bg-[var(--color-neo-pink)] text-black font-bold text-lg px-5 py-4 neo-border neo-shadow cursor-pointer outline-none focus:bg-[var(--color-neo-blue)] transition-colors rounded-none"
                >
                    {algorithms.map((algo) => (
                        <option key={algo.id} value={algo.id} className="font-bold bg-white text-black">
                            {algo.name}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-black font-bold neo-border-l border-l-4 border-black">
                    <svg className="fill-current h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default AlgorithmSelector;
