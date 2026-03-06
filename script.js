// =======================================
// Helper Functions
// =======================================

// Positive modulo (handles negative numbers correctly)
function mod(n, m) {
  return ((n % m) + m) % m;
}

// Greatest Common Divisor
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

// Modular Inverse using Extended Euclidean Algorithm
function modInverse(a, m) {
  a = mod(a, m);
  for (let x = 1; x < m; x++) {
    if (mod(a * x, m) === 1) return x;
  }
  return null;
}

// Extended Euclidean Algorithm for finding modular inverse
function extendedGCD(a, b) {
  if (b === 0) return { gcd: a, x: 1, y: 0 };
  let { gcd, x, y } = extendedGCD(b, a % b);
  return { gcd, x: y, y: x - Math.floor(a / b) * y };
}

// Clean text (remove non-alphabetic characters, convert to uppercase)
function cleanText(text) {
  return text.toUpperCase().replace(/[^A-Z]/g, '');
}

// =======================================
// 1. Caesar Cipher (Shift = 3)
// =======================================

function caesarEncrypt() {
  const input = document.getElementById("caesarTxt");
  const resultSpan = document.getElementById("caesarRes");
  if (!input || !resultSpan) return;
  
  const text = cleanText(input.value);
  if (!text) { 
    resultSpan.innerText = "Please enter valid text";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let originalCode = char.charCodeAt(0) - 65;
    let encryptedCode = mod(originalCode + 3, 26);
    result += String.fromCharCode(encryptedCode + 65);
    steps.push(`${char}(${originalCode}) → ${String.fromCharCode(encryptedCode + 65)}(${encryptedCode})`);
  }
  
  resultSpan.innerText = result;
  console.log("Encryption steps:", steps);
}

function caesarDecrypt() {
  const input = document.getElementById("caesarTxt");
  const resultSpan = document.getElementById("caesarRes");
  if (!input || !resultSpan) return;
  
  const text = cleanText(input.value);
  if (!text) { 
    resultSpan.innerText = "Please enter valid text";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let encryptedCode = char.charCodeAt(0) - 65;
    let decryptedCode = mod(encryptedCode - 3, 26);
    result += String.fromCharCode(decryptedCode + 65);
    steps.push(`${char}(${encryptedCode}) → ${String.fromCharCode(decryptedCode + 65)}(${decryptedCode})`);
  }
  
  resultSpan.innerText = result;
  console.log("Decryption steps:", steps);
}

// =======================================
// 2. General Shift Cipher
// =======================================

function generalShiftEncrypt() {
  const textInput = document.getElementById("gshiftTxt");
  const keyInput = document.getElementById("gshiftKey");
  const resultSpan = document.getElementById("gshiftRes");
  if (!textInput || !keyInput || !resultSpan) return;

  const text = cleanText(textInput.value);
  let shift = Number(keyInput.value) || 0;
  shift = mod(shift, 26);
  
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let originalCode = char.charCodeAt(0) - 65;
    let encryptedCode = mod(originalCode + shift, 26);
    result += String.fromCharCode(encryptedCode + 65);
    steps.push(`${char}(${originalCode}) → ${String.fromCharCode(encryptedCode + 65)}(${encryptedCode})`);
  }
  
  resultSpan.innerText = result;
  console.log("Encryption steps with shift", shift, ":", steps);
}

function generalShiftDecrypt() {
  const textInput = document.getElementById("gshiftTxt");
  const keyInput = document.getElementById("gshiftKey");
  const resultSpan = document.getElementById("gshiftRes");
  if (!textInput || !keyInput || !resultSpan) return;

  const text = cleanText(textInput.value);
  let shift = Number(keyInput.value) || 0;
  shift = mod(shift, 26);
  
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let encryptedCode = char.charCodeAt(0) - 65;
    let decryptedCode = mod(encryptedCode - shift, 26);
    result += String.fromCharCode(decryptedCode + 65);
    steps.push(`${char}(${encryptedCode}) → ${String.fromCharCode(decryptedCode + 65)}(${decryptedCode})`);
  }
  
  resultSpan.innerText = result;
  console.log("Decryption steps with shift", shift, ":", steps);
}

// =======================================
// 3. Affine Cipher
// =======================================

function affineEncrypt() {
  const textInput = document.getElementById("affineTxt");
  const aInput = document.getElementById("affA");
  const bInput = document.getElementById("affB");
  const resultSpan = document.getElementById("affineRes");
  if (!textInput || !aInput || !bInput || !resultSpan) return;

  const text = cleanText(textInput.value);
  const a = Number(aInput.value) || 5;
  const b = Number(bInput.value) || 8;
  
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }

  // Check if 'a' is coprime with 26
  if (gcd(a, 26) !== 1) {
    resultSpan.innerText = "Error: 'a' must be coprime with 26 (gcd(a,26) = 1)";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let x = char.charCodeAt(0) - 65;
    let encrypted = mod(a * x + b, 26);
    result += String.fromCharCode(encrypted + 65);
    steps.push(`${char}(${x}) → (${a}×${x} + ${b}) mod 26 = ${encrypted} → ${String.fromCharCode(encrypted + 65)}`);
  }
  
  resultSpan.innerText = result;
  console.log("Affine encryption steps:", steps);
}

function affineDecrypt() {
  const textInput = document.getElementById("affineTxt");
  const aInput = document.getElementById("affA");
  const bInput = document.getElementById("affB");
  const resultSpan = document.getElementById("affineRes");
  if (!textInput || !aInput || !bInput || !resultSpan) return;

  const text = cleanText(textInput.value);
  const a = Number(aInput.value) || 5;
  const b = Number(bInput.value) || 8;
  
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }

  // Find modular inverse of a
  const inv = modInverse(a, 26);
  if (!inv) {
    resultSpan.innerText = "Error: No modular inverse exists for 'a'";
    return;
  }

  let result = "";
  let steps = [];
  
  for (let char of text) {
    let y = char.charCodeAt(0) - 65;
    let decrypted = mod(inv * (y - b), 26);
    result += String.fromCharCode(decrypted + 65);
    steps.push(`${char}(${y}) → ${inv}×(${y} - ${b}) mod 26 = ${decrypted} → ${String.fromCharCode(decrypted + 65)}`);
  }
  
  resultSpan.innerText = result;
  console.log("Affine decryption steps:", steps);
}

// =======================================
// 4. Transposition Cipher (Simple Reverse)
// =======================================

function transpositionEncrypt() {
  const input = document.getElementById("transTxt");
  const resultSpan = document.getElementById("transRes");
  if (!input || !resultSpan) return;

  const text = input.value;
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }

  // Simple reverse as demonstration
  let reversed = text.split("").reverse().join("");
  resultSpan.innerText = reversed;
  
  console.log("Original:", text);
  console.log("Reversed:", reversed);
}

// =======================================
// 5. RSA Functions
// =======================================

function rsaGenerate() {
  const pInput = document.getElementById("rsaP");
  const qInput = document.getElementById("rsaQ");
  const resultSpan = document.getElementById("rsaKeyRes");
  const nInput = document.getElementById("rsaN");
  if (!pInput || !qInput || !resultSpan || !nInput) return;

  const p = Number(pInput.value);
  const q = Number(qInput.value);
  
  if (isNaN(p) || isNaN(q) || p < 2 || q < 2) {
    resultSpan.innerText = "Please enter valid prime numbers (≥ 2)";
    return;
  }

  // Check if p and q are prime (simplified check for demo)
  if (!isPrime(p) || !isPrime(q)) {
    resultSpan.innerText = "Warning: Numbers should be prime for RSA";
  }

  const n = p * q;
  const phi = (p - 1) * (q - 1);
  
  resultSpan.innerHTML = `
    <strong>n = p × q = ${p} × ${q} = ${n}</strong><br>
    <strong>φ(n) = (p-1)(q-1) = ${p-1} × ${q-1} = ${phi}</strong>
  `;
  nInput.value = n;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

function rsaToyEncrypt() {
  const textInput = document.getElementById("rsaEncTxt");
  const eInput = document.getElementById("rsaE");
  const nInput = document.getElementById("rsaN");
  const resultSpan = document.getElementById("rsaEncRes");
  if (!textInput || !eInput || !nInput || !resultSpan) return;

  const text = textInput.value.toUpperCase().trim();
  const e = Number(eInput.value);
  const n = Number(nInput.value);
  
  if (!text) { 
    resultSpan.innerText = "Please enter text";
    return;
  }
  
  if (isNaN(e) || isNaN(n) || n < 26) {
    resultSpan.innerText = "Invalid RSA parameters";
    return;
  }

  let result = [];
  let steps = [];
  
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      let m = char.charCodeAt(0) - 65; // Convert to number 0-25
      // Use modular exponentiation for large numbers
      let c = modPow(m, e, n);
      result.push(c);
      steps.push(`${char}(${m})^${e} mod ${n} = ${c}`);
    } else {
      result.push(char);
    }
  }
  
  resultSpan.innerText = result.join(" ");
  console.log("RSA encryption steps:", steps);
}

function rsaToyDecrypt() {
  const textInput = document.getElementById("rsaDecTxt");
  const dInput = document.getElementById("rsaD");
  const nInput = document.getElementById("rsaDecN");
  const resultSpan = document.getElementById("rsaDecRes");
  if (!textInput || !dInput || !nInput || !resultSpan) return;

  const ciphertext = textInput.value.trim();
  const d = Number(dInput.value);
  const n = Number(nInput.value);
  
  if (!ciphertext) { 
    resultSpan.innerText = "Please enter ciphertext";
    return;
  }

  let result = "";
  let steps = [];
  const numbers = ciphertext.split(/\s+/);
  
  for (let numStr of numbers) {
    const c = Number(numStr);
    if (isNaN(c)) { 
      result += numStr + " "; 
      continue; 
    }
    // Use modular exponentiation
    let m = modPow(c, d, n);
    if (m >= 0 && m <= 25) {
      result += String.fromCharCode(m + 65);
      steps.push(`${c}^${d} mod ${n} = ${m} → ${String.fromCharCode(m + 65)}`);
    } else {
      result += m + " ";
      steps.push(`${c}^${d} mod ${n} = ${m}`);
    }
  }
  
  resultSpan.innerText = result.trim();
  console.log("RSA decryption steps:", steps);
}

// Modular exponentiation (for RSA)
function modPow(base, exponent, modulus) {
  if (modulus === 1) return 0;
  let result = 1;
  base = base % modulus;
  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result = (result * base) % modulus;
    }
    exponent = Math.floor(exponent / 2);
    base = (base * base) % modulus;
  }
  return result;
}

// =======================================
// Back to Top Button
// =======================================

window.onscroll = function() {
  const backToTop = document.getElementById("backToTop");
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
};

document.getElementById("backToTop").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =======================================
// Initialize with sample values
// =======================================
window.onload = function() {
  // Set RSA decryption example
  const rsaDecTxt = document.getElementById("rsaDecTxt");
  if (rsaDecTxt) {
    rsaDecTxt.value = "2790 1115 1115 2455 2559"; // HELLO encrypted with p=61, q=53, e=7
  }
  
  console.log("Encryption Demo initialized");
};