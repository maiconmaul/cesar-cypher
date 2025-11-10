import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiUser, FiLogIn, FiShield, FiKey, FiCheckCircle } from 'react-icons/fi';
import './Auth.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(username, password);

    if (result.success) {
      navigate('/encrypt');
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="login-landing">
      <div className="login-container">
        {/* Lado Esquerdo - Informações e Descrição */}
        <div className="login-info">
          <div className="info-content">
            <div className="logo-section">
              <FiShield className="logo-icon" />
              <h1 className="system-title">Cifra de César</h1>
            </div>
            
            <p className="system-description">
              Sistema seguro de criptografia e descriptografia utilizando a técnica da Cifra de César. 
              Proteja suas mensagens com criptografia de ponta e autenticação JWT.
            </p>

            <div className="features-list">
              <div className="feature-item">
                <FiCheckCircle className="feature-icon" />
                <span>Criptografia segura com hash único</span>
              </div>
              <div className="feature-item">
                <FiCheckCircle className="feature-icon" />
                <span>Autenticação JWT para máxima segurança</span>
              </div>
              <div className="feature-item">
                <FiCheckCircle className="feature-icon" />
                <span>Interface moderna e intuitiva</span>
              </div>
              <div className="feature-item">
                <FiCheckCircle className="feature-icon" />
                <span>Chaves de uso único</span>
              </div>
            </div>

            <div className="illustration">
              <FiKey className="illustration-icon" />
            </div>
          </div>
        </div>

        {/* Lado Direito - Formulário de Login */}
        <div className="login-form-section">
          <div className="login-card">
            <div className="login-header">
              <FiLock className="login-icon" />
              <h2 className="login-title">Login</h2>
              <p className="login-subtitle">Entre com suas credenciais</p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username">
                  <FiUser className="input-icon" />
                  Usuário
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Digite seu usuário"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  <FiLock className="input-icon" />
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Digite sua senha"
                  disabled={loading}
                />
              </div>

              <button type="submit" className="btn-outline" disabled={loading}>
                <FiLogIn className="btn-icon" />
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            <p className="login-footer">
              Não tem uma conta? <Link to="/register">Cadastre-se</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
