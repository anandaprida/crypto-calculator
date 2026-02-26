import { cleanInput, mod, gcd, modInverse } from '../utils/cryptoHelpers';

/**
 * Affine Cipher Implementation
 * 
 * Affine cipher is a monoalphabetic substitution cipher.
 * Encryption: Ci = (a * Pi + b) mod 26
 * Decryption: Pi = a^-1 * (Ci - b) mod 26
 * 
 * Requirement: gcd(a, 26) must be 1 for a valid key.
 */

export const affineEncrypt = (plaintext, a, b) => {
    const p = cleanInput(plaintext);
    a = parseInt(a, 10);
    b = parseInt(b, 10);

    if (!p || isNaN(a) || isNaN(b)) return '';

    if (gcd(a, 26) !== 1) {
        throw new Error('Key "a" must be coprime with 26 (gcd(a, 26) = 1).');
    }

    let ciphertext = '';
    for (let i = 0; i < p.length; i++) {
        const pChar = p.charCodeAt(i) - 65;
        const cChar = mod(a * pChar + b, 26);
        ciphertext += String.fromCharCode(cChar + 65);
    }

    return ciphertext;
};

export const affineDecrypt = (ciphertext, a, b) => {
    const c = cleanInput(ciphertext);
    a = parseInt(a, 10);
    b = parseInt(b, 10);

    if (!c || isNaN(a) || isNaN(b)) return '';

    if (gcd(a, 26) !== 1) {
        throw new Error('Key "a" must be coprime with 26 (gcd(a, 26) = 1).');
    }

    const aInv = modInverse(a, 26);
    if (aInv === null) {
        throw new Error('Modular inverse for "a" does not exist.');
    }

    let plaintext = '';
    for (let i = 0; i < c.length; i++) {
        const cChar = c.charCodeAt(i) - 65;
        const pChar = mod(aInv * (cChar - b), 26);
        plaintext += String.fromCharCode(pChar + 65);
    }

    return plaintext;
};
