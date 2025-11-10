import { useState } from 'react';
import axios from 'axios';
import { FiLock, FiKey, FiCopy, FiAlertCircle, FiArrowRight, FiShield, FiFileText } from 'react-icons/fi';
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
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao criptografar mensagem');
      // Não limpar os campos de resultado em caso de erro - mantém o que estava antes
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    // Feedback visual melhorado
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
          <FiLock className="page-icon" />
          <div>
            <h1 className="page-title">Criptografar Mensagem</h1>
            <p className="page-subtitle">Proteja suas informações com a Cifra de César</p>
          </div>
        </div>
      </div>

      <div className="cipher-workspace">
        {/* Coluna Esquerda - Entrada */}
        <div className="workspace-column input-column">
          <div className="section-card">
            <div className="card-header">
              <FiFileText className="card-icon" />
              <h2 className="card-title">Mensagem Original</h2>
            </div>
            
            {error && (
              <div className="error-message">
                <FiAlertCircle className="error-icon" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="cipher-form">
              <div className="form-group">
                <label htmlFor="message">Digite sua mensagem</label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Digite a mensagem que deseja criptografar..."
                  disabled={loading}
                  rows={8}
                  className="message-input"
                />
                <div className="char-count">
                  {message.length} caracteres
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="step">
                  Passo de Criptografia
                  <span className="step-info">(Número de casas a deslocar)</span>
                </label>
                <div className="step-input-wrapper">
                  <input
                    type="number"
                    id="step"
                    value={step}
                    onChange={(e) => setStep(e.target.value)}
                    required
                    placeholder="Ex: 3"
                    disabled={loading}
                    className="step-input"
                  />
                  <div className="step-hint">
                    <small>Número inteiro positivo ou negativo</small>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-outline action-button" disabled={loading || !message.trim() || !step}>
                <FiShield className="btn-icon" />
                {loading ? 'Criptografando...' : 'Criptografar Mensagem'}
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
          <div className={`section-card result-card ${encryptedMessage ? '' : 'empty-result'}`}>
            <div className="card-header">
              <FiLock className="card-icon encrypted-icon" />
              <h2 className="card-title">Mensagem Criptografada</h2>
            </div>
            <div className="result-content-wrapper">
              <div className={`result-text ${encryptedMessage ? '' : 'empty-text'}`}>
                <code>{encryptedMessage || 'A mensagem criptografada aparecerá aqui...'}</code>
              </div>
              <button
                onClick={() => encryptedMessage && copyToClipboard(encryptedMessage, 'Mensagem')}
                className="btn-outline copy-button"
                disabled={!encryptedMessage}
              >
                <FiCopy className="btn-icon" />
                Copiar
              </button>
            </div>
          </div>

          <div className={`section-card hash-card ${hash ? '' : 'empty-result'}`}>
            <div className="card-header">
              <FiKey className="card-icon hash-icon" />
              <h2 className="card-title">Chave Privada (Hash)</h2>
            </div>
            {hash && (
              <div className="hash-warning-box">
                <FiAlertCircle className="warning-icon" />
                <p>
                  <strong>Importante:</strong> Guarde este hash com segurança! 
                  Ele será necessário para descriptografar e só pode ser usado uma vez.
                </p>
              </div>
            )}
            <div className="result-content-wrapper">
              <div className={`result-text hash-text ${hash ? '' : 'empty-text'}`}>
                <code>{hash || 'O hash aparecerá aqui após a criptografia...'}</code>
              </div>
              <button
                onClick={() => hash && copyToClipboard(hash, 'Hash')}
                className="btn-outline copy-button"
                disabled={!hash}
              >
                <FiCopy className="btn-icon" />
                Copiar Hash
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Encrypt;
