import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { User } from '../types';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  
  const userJson = localStorage.getItem('user');
  const user: User | null = userJson ? JSON.parse(userJson) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link style={{textDecoration: 'none', color: 'inherit'}} to="/">GYMSHOP</Link>
      </div>

      <div className="nav-links">
        <Link to="/">חנות</Link>

        {user?.isAdmin && (
          <Link to="/add-product" style={{ color: '#e2ff00', fontWeight: 'bold' }}>
            + הוספת מוצר
          </Link>
        )}

        {user ? (
          <>
            <Link to="/profile" className="user-name">שלום, {user.name}</Link>
            <button className="logout-btn" onClick={handleLogout}>התנתק</button>
          </>
        ) : (
          <>
            <Link to="/login">התחברות</Link>
            <Link to="/register">הרשמה</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;