import { cleanInput } from '../utils/cryptoHelpers';

/**
 * Playfair Cipher Implementation
 * 
 * Uses a 5x5 matrix of letters (omitting 'J' or combining 'I'/'J').
 * In this implementation, 'J' is treated as 'I'.
 */

// Generates the 5x5 Playfair matrix
export const generatePlayfairMatrix = (key) => {
    const k = cleanInput(key).replace(/J/g, 'I');
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
    let matrixString = '';

    for (let char of k + alphabet) {
        if (!matrixString.includes(char)) {
            matrixString += char;
        }
    }

    const matrix = [];
    for (let i = 0; i < 5; i++) {
        matrix.push(matrixString.slice(i * 5, i * 5 + 5).split(''));
    }
    return matrix;
};

// Finds the row and col of a character in the 5x5 matrix
const findPosition = (matrix, char) => {
    if (char === 'J') char = 'I';
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (matrix[row][col] === char) return { row, col };
        }
    }
    return null;
};

// Prepares plaintext by splitting into digrams, handling double letters
export const preparePlaintext = (text) => {
    let p = cleanInput(text).replace(/J/g, 'I');
    let prepared = '';

    for (let i = 0; i < p.length; i++) {
        prepared += p[i];
        if (i < p.length - 1 && p[i] === p[i + 1] && prepared.length % 2 !== 0) {
            prepared += 'X'; // insert X between duplicate letters
        }
    }

    if (prepared.length % 2 !== 0) {
        prepared += 'X'; // pad with X if length is odd
    }

    return prepared;
};

const processDigrams = (text, matrix, isEncrypt) => {
    let result = '';
    const shift = isEncrypt ? 1 : 4; // Add 4 is equivalent to subtracting 1 in mod 5

    for (let i = 0; i < text.length; i += 2) {
        const char1 = text[i];
        const char2 = text[i + 1];

        const pos1 = findPosition(matrix, char1);
        const pos2 = findPosition(matrix, char2);

        if (pos1.row === pos2.row) {
            // Same row: shift right (encrypt) or left (decrypt)
            result += matrix[pos1.row][(pos1.col + shift) % 5];
            result += matrix[pos2.row][(pos2.col + shift) % 5];
        } else if (pos1.col === pos2.col) {
            // Same column: shift down (encrypt) or up (decrypt)
            result += matrix[(pos1.row + shift) % 5][pos1.col];
            result += matrix[(pos2.row + shift) % 5][pos2.col];
        } else {
            // Rectangle: swap columns
            result += matrix[pos1.row][pos2.col];
            result += matrix[pos2.row][pos1.col];
        }
    }
    return result;
};

export const playfairEncrypt = (plaintext, key) => {
    if (!plaintext || !key) return '';
    const matrix = generatePlayfairMatrix(key);
    const prepared = preparePlaintext(plaintext);
    return processDigrams(prepared, matrix, true);
};

export const playfairDecrypt = (ciphertext, key) => {
    if (!ciphertext || !key) return '';
    // Ciphertext should already be even, but we clean it to be safe
    const c = cleanInput(ciphertext).replace(/J/g, 'I');
    if (c.length % 2 !== 0) {
        throw new Error('Invalid ciphertext length for Playfair cipher.');
    }
    const matrix = generatePlayfairMatrix(key);
    return processDigrams(c, matrix, false);
};
