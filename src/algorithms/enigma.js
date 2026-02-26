import { cleanInput, mod } from '../utils/cryptoHelpers';

/**
 * Enigma Cipher (Simplified)
 * 
 * Features:
 * - A simple Rotor system (1 to 3 rotors configurable)
 * - A Reflector (B or C type mapping)
 * - Rotors step sequentially (like an odometer)
 */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Standard Historical Rotors (simplified for usage)
export const ENIGMA_CONFIG = {
    rotors: {
        I: { wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
        II: { wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
        III: { wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' }
    },
    reflectors: {
        B: 'YRUHQSLDPXNGOKMIEBFZCWVJAT', // Standard UKW-B
        C: 'FVPJIAOYEDRZXWGCTKUQSBNMHL'  // Standard UKW-C
    }
};

// Maps char to index
const getIdx = (char) => char.charCodeAt(0) - 65;

// Go forward through a rotor
const passRotorForward = (char, wiring, offset) => {
    const indexIn = mod(getIdx(char) + offset, 26);
    const outChar = wiring[indexIn];
    return String.fromCharCode(mod(getIdx(outChar) - offset, 26) + 65);
};

// Go backward through a rotor
const passRotorBackward = (char, wiring, offset) => {
    const searchChar = String.fromCharCode(mod(getIdx(char) + offset, 26) + 65);
    const indexOut = wiring.indexOf(searchChar);
    return String.fromCharCode(mod(indexOut - offset, 26) + 65);
};

// Step the rotors
const stepRotors = (positions, types) => {
    let stepNext = true;

    for (let i = 0; i < positions.length; i++) {
        if (!stepNext) break;

        // Check if the current rotor is at its notch
        // Enigma generally steps BEFORE encryption
        const currentNotch = ENIGMA_CONFIG.rotors[types[i]].notch;
        const isAtNotch = String.fromCharCode(positions[i] + 65) === currentNotch;

        // Advance current rotor
        positions[i] = mod(positions[i] + 1, 26);

        // If it was at its notch, we cascade perfectly to the next rotor.
        // However, Enigma has a double stepping anomaly on the middle rotor. (Ignored for basic simplification or implemented softly here)
        stepNext = isAtNotch;
    }

    return positions;
};

/**
 * Encrypts/Decrypts text since Enigma is self-reciprocal.
 * @param {string} text 
 * @param {Array} rotorTypes e.g., ['I', 'II', 'III'] (right to left typically, but let's standardise index 0 is fastest)
 * @param {Array} initialPositions e.g., [0, 0, 0] or mapped from 'A', 'B', 'C'
 * @param {string} reflectorType 'B' or 'C'
 */
export const enigmaProcess = (text, rotorTypes = ['III', 'II', 'I'], initialPositions = [0, 0, 0], reflectorType = 'B') => {
    const p = cleanInput(text);
    if (!p) return '';

    let positions = [...initialPositions];
    let output = '';

    for (let i = 0; i < p.length; i++) {
        let char = p[i];

        // 1. Step the rotors (fastest first, index 0)
        positions = stepRotors(positions, rotorTypes);

        // 2. Forward pass through rotors
        for (let r = 0; r < rotorTypes.length; r++) {
            char = passRotorForward(char, ENIGMA_CONFIG.rotors[rotorTypes[r]].wiring, positions[r]);
        }

        // 3. Reflector
        char = ENIGMA_CONFIG.reflectors[reflectorType][getIdx(char)];

        // 4. Backward pass through rotors (in reverse order)
        for (let r = rotorTypes.length - 1; r >= 0; r--) {
            char = passRotorBackward(char, ENIGMA_CONFIG.rotors[rotorTypes[r]].wiring, positions[r]);
        }

        output += char;
    }

    return output;
};
