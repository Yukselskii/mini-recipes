import { Link, NavLink } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';
import '../styles/header.css';

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuthContext();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🍳</span>
          Mini Recipes
        </Link>
        
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/catalog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Catalog
          </NavLink>
          
          {isAuthenticated ? (
            <>
              <NavLink to="/create" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Create Recipe
              </NavLink>
              <NavLink to="/my-recipes" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                My Recipes
              </NavLink>
              <div className="user-section">
                <span className="user-name">Hello, {user.name}!</span>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

