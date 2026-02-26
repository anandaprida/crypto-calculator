import React from 'react';

const KeyInput = ({ algorithm, keys, setKeys }) => {
    const handleKeyChange = (field, value) => {
        setKeys((prev) => ({ ...prev, [field]: value }));
    };

    const inputClass = "w-full bg-white text-black font-bold text-sm md:text-base px-3 py-2 md:py-3 neo-border neo-shadow focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all rounded-none placeholder-gray-500 uppercase";

    const renderVigenereKey = () => (
        <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="text-sm md:text-base font-bold text-black uppercase whitespace-nowrap min-w-[120px]">
                Key (Alfabet):
            </label>
            <input
                type="text"
                value={keys.vigenereKey || ''}
                onChange={(e) => handleKeyChange('vigenereKey', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                className={inputClass}
                placeholder="INPUT KEY..."
            />
        </div>
    );

    const renderAffineKey = () => (
        <div className="flex flex-col md:flex-row gap-4 w-full">
            <div className="flex flex-1 items-center gap-2">
                <label className="text-sm md:text-base font-bold text-black uppercase whitespace-nowrap">
                    Key 'a':
                </label>
                <input
                    type="number"
                    value={keys.affineA || ''}
                    onChange={(e) => handleKeyChange('affineA', e.target.value)}
                    className={inputClass}
                    placeholder="E.G. 5"
                />
            </div>
            <div className="flex flex-1 items-center gap-2">
                <label className="text-sm md:text-base font-bold text-black uppercase whitespace-nowrap">
                    Key 'b':
                </label>
                <input
                    type="number"
                    value={keys.affineB || ''}
                    onChange={(e) => handleKeyChange('affineB', e.target.value)}
                    className={inputClass}
                    placeholder="E.G. 8"
                />
            </div>
        </div>
    );

    const renderPlayfairKey = () => (
        <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="text-sm md:text-base font-bold text-black uppercase whitespace-nowrap min-w-[150px]">
                Key (No 'J'):
            </label>
            <input
                type="text"
                value={keys.playfairKey || ''}
                onChange={(e) => handleKeyChange('playfairKey', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                className={inputClass}
                placeholder="INPUT KEY..."
            />
        </div>
    );

    const renderHillKey = () => (
        <div className="flex justify-center w-full h-full">
            <div className="flex flex-row items-start gap-4">
                {/* Small Dropdown */}
                <div className="flex shrink-0">
                    <div className="relative">
                        <select
                            value={keys.hillSize || 2}
                            onChange={(e) => handleKeyChange('hillSize', parseInt(e.target.value))}
                            className="appearance-none bg-[var(--color-neo-green)] text-black font-bold text-xs px-2 py-1 pr-6 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer outline-none rounded-none focus:bg-[var(--color-neo-blue)] transition-colors"
                        >
                            <option value={2} className="bg-white">2x2 Matrix</option>
                            <option value={3} className="bg-white">3x3 Matrix</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1 text-black font-bold border-l-2 border-black">
                            <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center">
                    <div className={`grid gap-2 ${keys.hillSize === 3 ? 'grid-cols-3' : 'grid-cols-2'} p-3 bg-[var(--color-neo-blue)] neo-border neo-shadow inline-grid`}>
                        {Array.from({ length: (keys.hillSize || 2) * (keys.hillSize || 2) }).map((_, i) => (
                            <input
                                key={i}
                                type="number"
                                value={(keys.hillMatrix && keys.hillMatrix[i]) || ''}
                                onChange={(e) => {
                                    const newMatrix = [...(keys.hillMatrix || Array((keys.hillSize || 2) * (keys.hillSize || 2)).fill(0))];
                                    newMatrix[i] = parseInt(e.target.value) || 0;
                                    handleKeyChange('hillMatrix', newMatrix);
                                }}
                                className="w-16 h-12 sm:w-20 sm:h-14 text-center bg-white text-black font-bold text-xl px-0 py-1 neo-border focus:outline-none focus:bg-[var(--color-neo-yellow)] rounded-none m-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:translate-x-[1px] focus:translate-y-[1px] focus:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
                                placeholder="0"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderEnigmaKey = () => (
        <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="text-sm md:text-base font-bold text-black uppercase whitespace-nowrap min-w-[150px]">
                Init Pos (3 chars):
            </label>
            <input
                type="text"
                maxLength={3}
                value={keys.enigmaPos || 'AAA'}
                onChange={(e) => handleKeyChange('enigmaPos', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                className={inputClass}
                placeholder="AAA"
            />
        </div>
    );

    return (
        <div className="p-4 md:p-5 bg-white neo-border neo-shadow mb-4 flex items-center min-h-[80px]">
            {algorithm === 'vigenere' && renderVigenereKey()}
            {algorithm === 'affine' && renderAffineKey()}
            {algorithm === 'playfair' && renderPlayfairKey()}
            {algorithm === 'hill' && renderHillKey()}
            {algorithm === 'enigma' && renderEnigmaKey()}
        </div>
    );
};

export default KeyInput;
