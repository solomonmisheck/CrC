import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { MODULES, MODULE_ORDER } from '../config/modules.js';

// App shell: fixed sidebar navigation + top bar + routed content area.
export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">⛪ ChurchMS</div>
        <nav>
          <NavLink to="/" end>📊 Dashboard</NavLink>
          {MODULE_ORDER.map((key) => (
            <NavLink key={key} to={`/${MODULES[key].path}`}>
              {MODULES[key].icon} {MODULES[key].label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="muted">Church Management System</div>
          <div className="user">
            <span className="badge">{user?.role}</span>
            <span>{user?.name}</span>
            <div className="avatar">{initials}</div>
            <button className="btn btn-sm btn-ghost" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
