const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const resultEl = document.getElementById('result');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');

const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+=[]{}<>?/';

function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function generatePassword() {
  let characters = '';
  if (uppercaseEl.checked) characters += uppercase;
  if (lowercaseEl.checked) characters += lowercase;
  if (numbersEl.checked) characters += numbers;
  if (symbolsEl.checked) characters += symbols;

  const length = +lengthEl.value;
  let password = '';
  for (let i = 0; i < length; i++) {
    password += getRandomChar(characters);
  }

  resultEl.value = password;
}

generateBtn.addEventListener('click', generatePassword);

copyBtn.addEventListener('click', () => {
  resultEl.select();
  document.execCommand('copy');
  alert('Password copied to clipboard!');
});
