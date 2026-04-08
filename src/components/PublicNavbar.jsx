import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './PublicNavbar.css';

const PublicNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    navigate('/Login');
  };

  const handleBrandClick = () => {
    navigate('/');
  };

  const isLoginPage = location.pathname === '/Login';

  return (
    <nav className="public-navbar">
      <div className="navbar-brand">
        {isLoginPage ? (
          <a onClick={handleBrandClick} className="brand-button">
            <h2>RepairTrack</h2>
          </a>
        ) : (
          <h2>RepairTrack</h2>
        )}
      </div>
      <div className="navbar-actions">
        {!isLoginPage && (
          <button 
            onClick={handleLogin} 
            className="login-btn"
          >
            Log In
          </button>
        )}
      </div>
    </nav>
  );
};

export default PublicNavbar;
