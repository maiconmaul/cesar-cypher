import { useState } from 'react';
import axios from 'axios';
import { FiLock, FiKey, FiCopy, FiAlertCircle } from 'react-icons/fi';
import './Cipher.css';

const Encrypt = () => {
  const [message, setMessage] = useState('');
  const [step, setStep] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [hash, setHash] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEncryptedMessage('');
    setHash('');

    if (!message.trim()) {
      setError('Por favor, digite uma mensagem');
      return;
    }

    if (step === '' || isNaN(parseInt(step))) {
      setError('Por favor, digite um passo válido (número inteiro)');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/cipher/encrypt', {
        message,
        step: parseInt(step)
      });

      setEncryptedMessage(response.data.encryptedMessage);
      setHash(response.data.hash);
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao criptografar mensagem');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copiado para a área de transferência!');
  };

  return (
    <div className="cipher-container">
      <div className="cipher-card">
        <div className="cipher-header">
          <FiLock className="cipher-icon" />
          <h2 className="cipher-title">Criptografar Mensagem</h2>
        </div>
        <p className="cipher-description">
          Digite sua mensagem e o passo (número de casas a serem deslocadas) para criptografar usando a Cifra de César.
        </p>

        {error && (
          <div className="error-message">
            <FiAlertCircle className="error-icon" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="cipher-form">
          <div className="form-group">
            <label htmlFor="message">Mensagem</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Digite a mensagem a ser criptografada"
              disabled={loading}
              rows={5}
            />
          </div>

          <div className="form-group">
            <label htmlFor="step">Passo (Número de casas)</label>
            <input
              type="number"
              id="step"
              value={step}
              onChange={(e) => setStep(e.target.value)}
              required
              placeholder="Ex: 3 (desloca 3 casas)"
              disabled={loading}
            />
            <small className="form-hint">
              Número inteiro positivo ou negativo. Ex: 3, -5, 10
            </small>
          </div>

          <button type="submit" className="btn-outline cipher-button" disabled={loading}>
            <FiLock className="btn-icon" />
            {loading ? 'Criptografando...' : 'Criptografar'}
          </button>
        </form>

        {encryptedMessage && (
          <div className="result-container">
            <div className="result-box">
              <h3>Mensagem Criptografada:</h3>
              <div className="result-content">
                <code>{encryptedMessage}</code>
                <button
                  onClick={() => copyToClipboard(encryptedMessage)}
                  className="btn-outline copy-button"
                >
                  <FiCopy className="btn-icon" />
                  Copiar
                </button>
              </div>
            </div>

            <div className="result-box hash-box">
              <h3>
                <FiKey className="hash-icon" />
                Hash (Chave Privada):
              </h3>
              <p className="hash-warning">
                <FiAlertCircle className="warning-icon" />
                Guarde este hash com segurança! Ele será necessário para descriptografar e só pode ser usado uma vez.
              </p>
              <div className="result-content">
                <code className="hash-code">{hash}</code>
                <button
                  onClick={() => copyToClipboard(hash)}
                  className="btn-outline copy-button"
                >
                  <FiCopy className="btn-icon" />
                  Copiar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Encrypt;
