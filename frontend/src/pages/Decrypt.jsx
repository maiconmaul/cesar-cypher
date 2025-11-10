import { useState } from 'react';
import axios from 'axios';
import './Cipher.css';

const Decrypt = () => {
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [hash, setHash] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setDecryptedMessage('');

    if (!encryptedMessage.trim()) {
      setError('Por favor, digite a mensagem criptografada');
      return;
    }

    if (!hash.trim()) {
      setError('Por favor, digite o hash');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/cipher/decrypt', {
        encryptedMessage,
        hash
      });

      setDecryptedMessage(response.data.decryptedMessage);
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao descriptografar mensagem');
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
        <h2 className="cipher-title">🔓 Descriptografar Mensagem</h2>
        <p className="cipher-description">
          Digite a mensagem criptografada e o hash correspondente para descriptografar usando a Cifra de César.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="cipher-form">
          <div className="form-group">
            <label htmlFor="encryptedMessage">Mensagem Criptografada</label>
            <textarea
              id="encryptedMessage"
              value={encryptedMessage}
              onChange={(e) => setEncryptedMessage(e.target.value)}
              required
              placeholder="Digite a mensagem criptografada"
              disabled={loading}
              rows={5}
            />
          </div>

          <div className="form-group">
            <label htmlFor="hash">Hash (Chave Privada)</label>
            <input
              type="text"
              id="hash"
              value={hash}
              onChange={(e) => setHash(e.target.value)}
              required
              placeholder="Digite o hash fornecido na criptografia"
              disabled={loading}
            />
            <small className="form-hint">
              O hash fornecido quando você criptografou a mensagem
            </small>
          </div>

          <button type="submit" className="cipher-button" disabled={loading}>
            {loading ? 'Descriptografando...' : 'Descriptografar'}
          </button>
        </form>

        {decryptedMessage && (
          <div className="result-container">
            <div className="result-box success-box">
              <h3>✅ Mensagem Descriptografada:</h3>
              <div className="result-content">
                <code className="decrypted-text">{decryptedMessage}</code>
                <button
                  onClick={() => copyToClipboard(decryptedMessage)}
                  className="copy-button"
                >
                  📋 Copiar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Decrypt;

