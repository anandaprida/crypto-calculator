import { cleanInput, mod } from '../utils/cryptoHelpers';

/**
 * Vigenere Cipher Implementation
 * 
 * Vigenere cipher is a polyalphabetic substitution cipher.
 * Encryption: Ci = (Pi + Ki) mod 26
 * Decryption: Pi = (Ci - Ki) mod 26
 */

export const vigenereEncrypt = (plaintext, key) => {
    const p = cleanInput(plaintext);
    const k = cleanInput(key);

    if (!p || !k) return '';

    let ciphertext = '';
    for (let i = 0; i < p.length; i++) {
        const pChar = p.charCodeAt(i) - 65;
        const kChar = k.charCodeAt(i % k.length) - 65;
        const cChar = mod(pChar + kChar, 26) + 65;
        ciphertext += String.fromCharCode(cChar);
    }

    return ciphertext;
};

export const vigenereDecrypt = (ciphertext, key) => {
    const c = cleanInput(ciphertext);
    const k = cleanInput(key);

    if (!c || !k) return '';

    let plaintext = '';
    for (let i = 0; i < c.length; i++) {
        const cChar = c.charCodeAt(i) - 65;
        const kChar = k.charCodeAt(i % k.length) - 65;
        const pChar = mod(cChar - kChar, 26) + 65;
        plaintext += String.fromCharCode(pChar);
    }

    return plaintext;
};
