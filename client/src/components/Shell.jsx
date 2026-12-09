import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Shell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  return (
    <div className="shell">
      <header className={`topbar ${solid ? 'topbar-solid' : ''}`}>
        <div className="topbar-inner">
          <NavLink to="/" className="brand" aria-label="WatchSpaces home">
            <span className="brand-mark">W</span>
            <span className="brand-word">
              WATCH<span>SPACES</span>
            </span>
          </NavLink>

          <nav className="topnav" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => `topnav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink
              to="/browse"
              className={({ isActive }) => `topnav-link ${isActive ? 'active' : ''}`}
            >
              Films
            </NavLink>
            <NavLink
              to="/browse?genre=Noir"
              className={() => 'topnav-link'}
            >
              Noir
            </NavLink>
            {user?.role === 'admin' && (
              <NavLink
                to="/admin"
                className={({ isActive }) => `topnav-link ${isActive ? 'active' : ''}`}
              >
                Studio
              </NavLink>
            )}
          </nav>

          <div className="topbar-right">
            <NavLink className="topnav-link ghost" to="/browse">
              <span aria-hidden="true">⌕</span> Search
            </NavLink>
            <button
              type="button"
              className="avatar-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Account menu"
            >
              <span className="avatar">{initials(user?.displayName) || '?'}</span>
            </button>
            {menuOpen && (
              <div className="account-menu" onMouseLeave={() => setMenuOpen(false)}>
                <div className="account-head">
                  <span className="avatar">{initials(user?.displayName) || '?'}</span>
                  <div>
                    <div className="account-name">{user?.displayName}</div>
                    <div className="account-role">{user?.role}</div>
                  </div>
                </div>
                <button type="button" className="account-action" onClick={handleSignOut}>
                  Sign out of WatchSpaces
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="main main-top">
        <Outlet />
      </main>
    </div>
  );
}
