import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FiShield, FiLock, FiUnlock, FiUser, FiLogOut } from 'react-icons/fi';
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
          <div className="nav-brand">
            <FiShield className="brand-icon" />
            <h1 className="nav-title">Cifra de César</h1>
          </div>
          <div className="nav-links">
            <Link to="/encrypt" className="nav-link">
              <FiLock className="nav-link-icon" />
              Criptografar
            </Link>
            <Link to="/decrypt" className="nav-link">
              <FiUnlock className="nav-link-icon" />
              Descriptografar
            </Link>
            <div className="user-info">
              <span className="username">
                <FiUser className="user-icon" />
                {user?.username}
              </span>
              <button onClick={handleLogout} className="logout-btn">
                <FiLogOut className="logout-icon" />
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
