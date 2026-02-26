import React, { useState, useEffect } from 'react';
import AlgorithmSelector from './AlgorithmSelector';
import KeyInput from './KeyInput';
import { vigenereEncrypt, vigenereDecrypt } from '../algorithms/vigenere';
import { affineEncrypt, affineDecrypt } from '../algorithms/affine';
import { playfairEncrypt, playfairDecrypt } from '../algorithms/playfair';
import { hillEncrypt, hillDecrypt } from '../algorithms/hill';
import { enigmaProcess } from '../algorithms/enigma';

const CipherInterface = () => {
    const [selectedAlgorithm, setSelectedAlgorithm] = useState('vigenere');
    const [isEncryptMode, setIsEncryptMode] = useState(true);
    const [keys, setKeys] = useState({
        vigenereKey: 'KEY',
        affineA: 5,
        affineB: 8,
        playfairKey: 'TEKNIK',
        hillSize: 2,
        hillMatrix: [3, 3, 2, 5],
        enigmaPos: 'AAA',
    });

    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [error, setError] = useState('');

    // Auto-process when input, key, algorithm, or mode changes
    useEffect(() => {
        if (!inputText) {
            setOutputText('');
            setError('');
            return;
        }

        setError('');
        try {
            let result = '';
            if (selectedAlgorithm === 'vigenere') {
                result = isEncryptMode
                    ? vigenereEncrypt(inputText, keys.vigenereKey)
                    : vigenereDecrypt(inputText, keys.vigenereKey);
            } else if (selectedAlgorithm === 'affine') {
                result = isEncryptMode
                    ? affineEncrypt(inputText, keys.affineA, keys.affineB)
                    : affineDecrypt(inputText, keys.affineA, keys.affineB);
            } else if (selectedAlgorithm === 'playfair') {
                result = isEncryptMode
                    ? playfairEncrypt(inputText, keys.playfairKey)
                    : playfairDecrypt(inputText, keys.playfairKey);
            } else if (selectedAlgorithm === 'hill') {
                const size = keys.hillSize || 2;
                const matrix1D = keys.hillMatrix || Array(size * size).fill(0);
                const matrix2D = [];
                for (let i = 0; i < size; i++) {
                    matrix2D.push(matrix1D.slice(i * size, i * size + size));
                }
                result = isEncryptMode
                    ? hillEncrypt(inputText, matrix2D)
                    : hillDecrypt(inputText, matrix2D);
            } else if (selectedAlgorithm === 'enigma') {
                const pos = keys.enigmaPos || 'AAA';
                const initialPositions = [
                    (pos.charCodeAt(0) || 65) - 65,
                    (pos.charCodeAt(1) || 65) - 65,
                    (pos.charCodeAt(2) || 65) - 65,
                ];
                result = enigmaProcess(inputText, ['III', 'II', 'I'], initialPositions, 'B');
            }

            setOutputText(result);
        } catch (err) {
            setError(err.message || 'Error processing data.');
            setOutputText('');
        }
    }, [inputText, keys, selectedAlgorithm, isEncryptMode]);

    return (
        <div className="w-full max-w-6xl mx-auto relative h-full flex flex-col">
            <div className="bg-[var(--color-neo-purple)] p-4 md:p-6 neo-border neo-shadow flex-1 flex flex-col">

                {/* Top Controls Row */}
                <div className="flex flex-col gap-4 md:gap-6 mb-6">
                    <div className="flex flex-col xl:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-bold text-black mb-1 uppercase tracking-wider">
                                SELECT CIPHER ↘
                            </label>
                            <div className="relative h-[48px] lg:h-[52px]">
                                <select
                                    value={selectedAlgorithm}
                                    onChange={(e) => setSelectedAlgorithm(e.target.value)}
                                    className="w-full h-full appearance-none bg-[var(--color-neo-pink)] text-black font-bold text-base px-4 py-2 neo-border neo-shadow cursor-pointer outline-none focus:bg-[var(--color-neo-blue)] transition-colors rounded-none"
                                >
                                    <option value="vigenere" className="font-bold bg-white text-black">Vigenere Cipher</option>
                                    <option value="affine" className="font-bold bg-white text-black">Affine Cipher</option>
                                    <option value="playfair" className="font-bold bg-white text-black">Playfair Cipher</option>
                                    <option value="hill" className="font-bold bg-white text-black">Hill Cipher</option>
                                    <option value="enigma" className="font-bold bg-white text-black">Enigma Cipher</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black font-bold neo-border-l border-l-4 border-black">
                                    <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="flex-[2]">
                            <label className="block text-sm font-bold text-black mb-1 uppercase tracking-wider">
                                KEY PARAMS ↘
                            </label>
                            <KeyInput
                                algorithm={selectedAlgorithm}
                                keys={keys}
                                setKeys={setKeys}
                            />
                        </div>
                    </div>

                    {/* Action Toggle */}
                    <div className="w-full flex justify-center">
                        <div className="flex w-full max-w-md bg-black neo-border p-1 neo-shadow-sm h-[48px] md:h-[56px]">
                            <button
                                onClick={() => setIsEncryptMode(true)}
                                className={`flex-1 text-sm md:text-lg font-bold uppercase transition-colors ${isEncryptMode ? 'bg-[var(--color-neo-yellow)] text-black shadow-inner' : 'text-white hover:bg-gray-800'
                                    }`}
                            >
                                Encrypt
                            </button>
                            <button
                                onClick={() => setIsEncryptMode(false)}
                                className={`flex-1 text-sm md:text-lg font-bold uppercase transition-colors ${!isEncryptMode ? 'bg-[var(--color-neo-green)] text-black shadow-inner' : 'text-white hover:bg-gray-800'
                                    }`}
                            >
                                Decrypt
                            </button>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-[var(--color-neo-red)] text-white font-bold text-sm neo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
                        <span className="text-xl">⚠️</span> {error}
                    </div>
                )}

                {/* Text Areas Row - Takes remaining height */}
                <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[250px]">
                    {/* Input Box */}
                    <div className="flex-1 flex flex-col relative group h-full">
                        <div className={`absolute -top-3 -left-3 px-2 py-0.5 text-sm font-bold neo-border z-10 
              ${isEncryptMode ? 'bg-[var(--color-neo-yellow)]' : 'bg-[var(--color-neo-green)]'}`}>
                            INPUT
                        </div>
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                            className="w-full h-full bg-white text-black font-bold text-lg p-4 pt-6 neo-border neo-shadow focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all resize-none placeholder-gray-400"
                            placeholder="TYPE HERE..."
                        />
                    </div>

                    <div className="lg:flex flex-col justify-center items-center z-20 py-4 lg:py-0 lg:-mx-4">
                        <div className="bg-[var(--color-neo-pink)] p-3 neo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] lg:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-90 lg:rotate-0 flex items-center justify-center">
                            <svg className="w-6 h-6 lg:w-8 lg:h-8 text-black" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24">
                                <path strokeLinecap="square" strokeLinejoin="miter" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </div>
                    </div>

                    {/* Output Box */}
                    <div className="flex-1 flex flex-col relative h-full">
                        <div className={`absolute -top-3 -right-3 px-2 py-0.5 text-sm font-bold neo-border z-10
              ${isEncryptMode ? 'bg-[var(--color-neo-green)]' : 'bg-[var(--color-neo-yellow)]'}`}>
                            OUTPUT
                        </div>
                        <div className="relative h-full flex w-full">
                            <textarea
                                readOnly
                                value={outputText}
                                className="w-full h-full bg-black text-[var(--color-neo-green)] font-mono font-bold text-lg p-4 pt-6 neo-border neo-shadow resize-none outline-none selection:bg-[var(--color-neo-pink)] selection:text-black"
                                placeholder="RESULT WILL APPEAR HERE..."
                            />
                            {outputText && (
                                <button
                                    onClick={() => navigator.clipboard.writeText(outputText)}
                                    className="absolute bottom-3 right-3 p-2 bg-[var(--color-neo-pink)] text-black font-bold text-sm neo-border hover:bg-[var(--color-neo-yellow)] neo-shadow-hover transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
                                    title="Copy output"
                                >
                                    COPY
                                </button>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CipherInterface;
