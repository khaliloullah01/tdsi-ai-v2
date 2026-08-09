import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { path: '/home',        label: 'Accueil',      icon: '⌂' },
  { path: '/bibliotheque',label: 'Bibliothèque', icon: '◈' },
  { path: '/mes-cours',   label: 'Mes Cours',    icon: '★' },
  { path: '/chatbot',     label: 'Chatbot IA',   icon: '◉' },
  { path: '/historique',  label: 'Historique',   icon: '◷' },
  { path: '/programme',   label: 'Programme',    icon: '▦' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const location         = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <nav className="navbar">
      {/* Brand */}
      <a href="/home" className="navbar-brand">
        tdsi<span>.ai</span>
      </a>

      {/* Links */}
      <div className="navbar-links">
        {navLinks.map(link => (
          <a
            key={link.path}
            href={link.path}
            className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            <span className="icon">{link.icon}</span>
            {link.label}
          </a>
        ))}
        {user?.role === 'admin' && (
          <a
            href="/admin"
            className={`navbar-link ${location.pathname === '/admin' ? 'active' : ''}`}
            style={{ color: 'var(--coral)' }}
          >
            <span className="icon">⚙</span>
            Admin
          </a>
        )}
      </div>

      {/* Actions */}
      <div className="navbar-actions">
        <div
          className="navbar-avatar"
          title={user?.name}
        >
          {initials}
        </div>
        <button
          onClick={handleLogout}
          className="btn btn-danger btn-sm"
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
}