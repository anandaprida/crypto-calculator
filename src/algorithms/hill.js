import { cleanInput, mod, modInverse, gcd } from '../utils/cryptoHelpers';

/**
 * Hill Cipher Implementation
 * 
 * Hill cipher uses matrix multiplication.
 * Encryption: C = (K * P) mod 26
 * Decryption: P = (K^-1 * C) mod 26
 * 
 * Requires validation:
 * - Determinant of K must be coprime with 26.
 */

// Helper to calculate the determinant of a 2x2 or 3x3 matrix
export const getDeterminant = (matrix) => {
    if (matrix.length === 2) {
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    } else if (matrix.length === 3) {
        return (
            matrix[0][0] * (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) -
            matrix[0][1] * (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
            matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0])
        );
    }
    throw new Error('Only 2x2 and 3x3 matrices are supported.');
};

// Helper to calculate the adjugate matrix mod 26
export const getAdjugateMatrix = (matrix) => {
    if (matrix.length === 2) {
        return [
            [matrix[1][1], -matrix[0][1]],
            [-matrix[1][0], matrix[0][0]]
        ];
    } else if (matrix.length === 3) {
        const adj = [
            [
                (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]),
                -(matrix[0][1] * matrix[2][2] - matrix[0][2] * matrix[2][1]),
                (matrix[0][1] * matrix[1][2] - matrix[0][2] * matrix[1][1])
            ],
            [
                -(matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]),
                (matrix[0][0] * matrix[2][2] - matrix[0][2] * matrix[2][0]),
                -(matrix[0][0] * matrix[1][2] - matrix[0][2] * matrix[1][0])
            ],
            [
                (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0]),
                -(matrix[0][0] * matrix[2][1] - matrix[0][1] * matrix[2][0]),
                (matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0])
            ]
        ];
        return adj;
    }
};

// Calculate the inverse matrix mod 26
export const getInverseMatrix = (matrix) => {
    const det = getDeterminant(matrix);
    const detMod = mod(det, 26);

    if (gcd(detMod, 26) !== 1) {
        throw new Error('Determinant is not coprime with 26. Key matrix is not invertible.');
    }

    const detInv = modInverse(detMod, 26);
    if (detInv === null) {
        throw new Error('Modular inverse of determinant does not exist.');
    }

    const adj = getAdjugateMatrix(matrix);
    const size = matrix.length;
    const inverseModMatrix = [];

    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            row.push(mod(adj[i][j] * detInv, 26));
        }
        inverseModMatrix.push(row);
    }

    return inverseModMatrix;
};

// Helper to multiply a vector by a matrix and mod by 26
const multiplyMatrixVector = (matrix, vector) => {
    const size = matrix.length;
    const result = new Array(size).fill(0);

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            result[i] += matrix[i][j] * vector[j];
        }
        result[i] = mod(result[i], 26);
    }

    return result;
};

// Generic encrypt/decrypt function using matrix multiplication
const processHill = (text, matrix, padChar = 'X') => {
    const size = matrix.length;

    // Pad the text to be a multiple of the matrix size
    while (text.length % size !== 0) {
        text += padChar;
    }

    let result = '';
    for (let i = 0; i < text.length; i += size) {
        const vector = [];
        for (let j = 0; j < size; j++) {
            vector.push(text.charCodeAt(i + j) - 65);
        }

        const outVector = multiplyMatrixVector(matrix, vector);
        for (let j = 0; j < size; j++) {
            result += String.fromCharCode(outVector[j] + 65);
        }
    }

    return result;
};

export const hillEncrypt = (plaintext, keyMatrix) => {
    if (!plaintext || !keyMatrix || keyMatrix.length === 0) return '';
    const p = cleanInput(plaintext);
    return processHill(p, keyMatrix, 'X');
};

export const hillDecrypt = (ciphertext, keyMatrix) => {
    if (!ciphertext || !keyMatrix || keyMatrix.length === 0) return '';
    const c = cleanInput(ciphertext);

    if (c.length % keyMatrix.length !== 0) {
        throw new Error('Ciphertext length is not a multiple of the matrix size.');
    }

    const inverseMatrix = getInverseMatrix(keyMatrix);
    return processHill(c, inverseMatrix, 'X');
};
