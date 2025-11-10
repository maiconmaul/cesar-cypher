import { useState } from 'react';
import axios from 'axios';
import { FiUnlock, FiKey, FiCopy, FiCheckCircle, FiAlertCircle, FiArrowRight, FiShield, FiLock } from 'react-icons/fi';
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
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao descriptografar mensagem');
      // Não limpar o campo de resultado em caso de erro - mantém o que estava antes
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = `${type} copiado!`;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 2000);
  };

  return (
    <div className="cipher-page">
      <div className="cipher-header-section">
        <div className="header-content">
          <FiUnlock className="page-icon" />
          <div>
            <h1 className="page-title">Descriptografar Mensagem</h1>
            <p className="page-subtitle">Recupere sua mensagem original usando o hash</p>
          </div>
        </div>
      </div>

      <div className="cipher-workspace">
        {/* Coluna Esquerda - Entrada */}
        <div className="workspace-column input-column">
          <div className="section-card">
            <div className="card-header">
              <FiLock className="card-icon" />
              <h2 className="card-title">Mensagem Criptografada</h2>
            </div>
            
            {error && (
              <div className="error-message">
                <FiAlertCircle className="error-icon" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="cipher-form">
              <div className="form-group">
                <label htmlFor="encryptedMessage">Cole a mensagem criptografada</label>
                <textarea
                  id="encryptedMessage"
                  value={encryptedMessage}
                  onChange={(e) => setEncryptedMessage(e.target.value)}
                  required
                  placeholder="Cole aqui a mensagem criptografada..."
                  disabled={loading}
                  rows={6}
                  className="message-input"
                />
                <div className="char-count">
                  {encryptedMessage.length} caracteres
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="hash">
                  <FiKey className="input-icon" />
                  Chave Privada (Hash)
                </label>
                <input
                  type="text"
                  id="hash"
                  value={hash}
                  onChange={(e) => setHash(e.target.value)}
                  required
                  placeholder="Cole o hash fornecido na criptografia"
                  disabled={loading}
                  className="hash-input"
                />
                <div className="hash-hint">
                  <small>O hash único gerado durante a criptografia</small>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-outline action-button" 
                disabled={loading || !encryptedMessage.trim() || !hash.trim()}
              >
                <FiShield className="btn-icon" />
                {loading ? 'Descriptografando...' : 'Descriptografar Mensagem'}
              </button>
            </form>
          </div>
        </div>

        {/* Seta/Divisor Visual */}
        <div className="workspace-arrow">
          <FiArrowRight className="arrow-icon" />
        </div>

        {/* Coluna Direita - Resultado */}
        <div className="workspace-column output-column">
          <div className={`section-card result-card success-result ${decryptedMessage ? '' : 'empty-result'}`}>
            <div className="card-header">
              <FiCheckCircle className="card-icon success-icon" />
              <h2 className="card-title">Mensagem Descriptografada</h2>
            </div>
            {decryptedMessage && (
              <div className="success-badge">
                <FiShield className="badge-icon" />
                <span>Descriptografia realizada com sucesso!</span>
              </div>
            )}
            <div className="result-content-wrapper">
              <div className={`result-text decrypted-text ${decryptedMessage ? '' : 'empty-text'}`}>
                <code>{decryptedMessage || 'A mensagem descriptografada aparecerá aqui...'}</code>
              </div>
              <button
                onClick={() => decryptedMessage && copyToClipboard(decryptedMessage, 'Mensagem')}
                className="btn-outline copy-button"
                disabled={!decryptedMessage}
              >
                <FiCopy className="btn-icon" />
                Copiar Mensagem
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Decrypt;
