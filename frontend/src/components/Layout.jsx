import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-title">🔐 Cifra de César</h1>
          <div className="nav-links">
            <Link to="/encrypt" className="nav-link">Criptografar</Link>
            <Link to="/decrypt" className="nav-link">Descriptografar</Link>
            <div className="user-info">
              <span className="username">👤 {user?.username}</span>
              <button onClick={handleLogout} className="logout-btn">
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;

