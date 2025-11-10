/**
 * Implementação da Cifra de César
 * Suporta caracteres alfanuméricos (a-z, A-Z, 0-9)
 */

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const ALPHANUMERIC = ALPHABET + ALPHABET.toUpperCase() + NUMBERS;

/**
 * Criptografa uma mensagem usando a Cifra de César
 * @param {string} message - Mensagem a ser criptografada
 * @param {number} step - Número de casas a serem deslocadas
 * @returns {string} - Mensagem criptografada
 */
function encrypt(message, step) {
  if (!message || typeof message !== 'string') {
    throw new Error('Mensagem inválida');
  }

  // Normalizar o step para trabalhar com o tamanho do alfabeto alfanumérico
  const totalChars = ALPHANUMERIC.length;
  step = ((step % totalChars) + totalChars) % totalChars; // Garante step positivo

  let encrypted = '';

  for (let char of message) {
    const index = ALPHANUMERIC.indexOf(char);
    
    if (index !== -1) {
      // Caractere alfanumérico - aplicar cifra
      const newIndex = (index + step) % totalChars;
      encrypted += ALPHANUMERIC[newIndex];
    } else {
      // Caractere não alfanumérico - manter como está
      encrypted += char;
    }
  }

  return encrypted;
}

/**
 * Descriptografa uma mensagem usando a Cifra de César
 * @param {string} encryptedMessage - Mensagem criptografada
 * @param {number} step - Número de casas que foram deslocadas
 * @returns {string} - Mensagem descriptografada
 */
function decrypt(encryptedMessage, step) {
  if (!encryptedMessage || typeof encryptedMessage !== 'string') {
    throw new Error('Mensagem criptografada inválida');
  }

  // Para descriptografar, usamos o step negativo
  return encrypt(encryptedMessage, -step);
}

/**
 * Gera um hash único para a chave de descriptografia
 * @returns {string} - Hash único
 */
function generateHash() {
  const chars = ALPHANUMERIC;
  let hash = '';
  const length = 32; // Tamanho do hash
  
  for (let i = 0; i < length; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  // Adiciona timestamp para garantir unicidade
  const timestamp = Date.now().toString(36);
  return hash + timestamp;
}

module.exports = {
  encrypt,
  decrypt,
  generateHash
};

