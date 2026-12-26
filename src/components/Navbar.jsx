import { Link } from 'react-router-dom';
import { BsPersonCircle } from 'react-icons/bs';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="top-navbar">
      <Link className="mobile-brand" to="/dashboard">SMS</Link>
      <div className="navbar-spacer" />
      <div className="navbar-actions">
        <Link className="navbar-profile" to="/settings">
          <BsPersonCircle />
          <div>
            <strong>{user?.displayName || 'Administrator'}</strong>
            <span>Institute Staff</span>
          </div>
        </Link>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={logout}>
          Sign out
        </button>
        </div>
    </header>
  );
}
