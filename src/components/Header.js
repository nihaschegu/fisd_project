import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import '../styles/Header.css';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={handleLogoClick}>
          <h1>🏠 HomeStay & Tourism</h1>
        </div>
        
        <nav className="nav-menu">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/homestays">Homestays</a></li>
            <li><a href="/attractions">Attractions</a></li>
            {!user && (
              <>
                <li><a href="/login">Login</a></li>
                <li><a href="/register">Register</a></li>
              </>
            )}
          </ul>
        </nav>

        <div className="header-right">
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              <span className="user-role">({user.role})</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
              {user.role === 'admin' && (
                <a href="/admin" className="admin-link">Admin Panel</a>
              )}
              {user.role === 'homestay-host' && (
                <a href="/host-dashboard" className="dashboard-link">My Dashboard</a>
              )}
              {user.role === 'tourist' && (
                <a href="/tourist-dashboard" className="dashboard-link">My Bookings</a>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default Header;
