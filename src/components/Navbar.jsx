import React from 'react';
import { useNavigate } from 'react-router-dom';
import { clearUserSession } from '../services/authService';
import './Navbar.css';

const Navbar = ({ user = { name: '', avatar: '/vite.svg' } }) => {

  const navigate = useNavigate();
  const safeUser = user && user.avatar ? user : { name: 'John Doe', avatar: '/vite.svg' };

  const handleLogout = () => {
    clearUserSession();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>RepairTrack</h2>
      </div>
      <div className="navbar-user">
        <div className="user-info">
          <img 
            src={safeUser.avatar} 
            alt="User Avatar" 
            className="user-avatar"
          />
          <span className="user-name">{safeUser.name}</span>
        </div>
        <button 
          onClick={handleLogout} 
          className="logout-btn"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
