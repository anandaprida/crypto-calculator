/**
 * Sanitizes input to purely uppercase alphabetic characters (A-Z).
 * @param {string} text - The input text to clean.
 * @returns {string} The cleaned, uppercase text.
 */
export const cleanInput = (text) => {
    return text.toUpperCase().replace(/[^A-Z]/g, '');
};

/**
 * Calculates true modulo (handles negative numbers correctly).
 * @param {number} n - The dividend.
 * @param {number} m - The divisor.
 * @returns {number} The true mathematical modulo.
 */
export const mod = (n, m) => {
    return ((n % m) + m) % m;
};

/**
 * Calculates the greatest common divisor (GCD) of a and b.
 */
export const gcd = (a, b) => {
    return b === 0 ? a : gcd(b, a % b);
};

/**
 * Calculates the modular multiplicative inverse of a modulo m.
 * If gcd(a, m) != 1, an inverse doesn't exist and it returns null.
 */
export const modInverse = (a, m) => {
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x;
        }
    }
    return null;
};
