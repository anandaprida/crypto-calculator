# 🧮 Calculator Cryptography

**Calculator Cryptography** is a web-based encryption and decryption tool built with React and Tailwind CSS. It features a striking **Neobrutalist UI** design and implements classic cryptographic algorithms entirely from scratch in pure JavaScript, without relying on any external cryptographic libraries.

This project was developed for the **Kriptografi B** course by **PRIDA**.

## ✨ Features

- **Neobrutalist Design:** A bold, high-contrast user interface with heavy shadows, thick borders, and vibrant colors.
- **Pure JS Algorithms:** All ciphers are implemented zero-dependency.
- **Responsive Layout:** Compact, single-viewport design that works on desktop and mobile.
- **Real-time Processing:** Auto-encryption/decryption as you type.
- **Input Sanitization:** Automatically format input and keys (uppercase, alphabet only).
- **Copy to Clipboard:** One-click copy for your ciphertext/plaintext results.

## 🔐 Supported Ciphers

1. **Vigenere Cipher:** Polyalphabetic substitution.
2. **Affine Cipher:** Monoalphabetic substitution with coprime validation (`gcd(a, 26) = 1`).
3. **Playfair Cipher:** Digram substitution using a 5x5 matrix (combining I and J).
4. **Hill Cipher:** Block substitution using 2x2 or 3x3 matrices with determinant validation to ensure it is invertible modulo 26.
5. **Enigma Cipher:** A simplified implementation of the classic Enigma machine using 3 rotors (I, II, III) and a B reflector.

## 🚀 Getting Started

To run this project locally, ensure you have Node.js installed (v18 or v20 recommended).

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/crypto-calculator.git
   cd crypto-calculator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port specified in your terminal).

## 🛠️ Build & Deploy

To create a production-ready build for deployment (e.g., to Vercel, Netlify, or GitHub Pages):

```bash
npm run build
```
This will generate a `dist` folder. You can preview the production build locally using:
```bash
npm run preview
```

## 📝 Example Test Cases (Plaintext ➡️ Ciphertext)

To verify the implementation, try these scenarios:

- **Vigenere:** 
  - Plaintext: `KRIPTOGRAFI` | Key: `KUNCI` ➡️ Ciphertext: `UBDPNWIZKPS`

- **Affine:** 
  - Plaintext: `KRIPTOGRAFI` | Key a: `5`, Key b: `8` ➡️ Ciphertext: `WZQFNISZUPO`

- **Playfair:** 
  - Plaintext: `TEKNIK` | Key: `RAHASIA` ➡️ Ciphertext: `PBOQNA`

- **Hill (2x2):**
  - Plaintext: `HELP` | Key Matrix: `[3, 3, 2, 5]` ➡️ Ciphertext: `HIAT`

## 👨‍💻 Credits

- **Course:** Kriptografi B
- **Author:** Prida
- **Tech Stack:** React, Vite, Tailwind CSS

---
*Disclaimer: This project was built entirely for educational purposes.*
