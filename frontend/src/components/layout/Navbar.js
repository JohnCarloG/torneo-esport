import React from 'react';
import { NavLink } from 'react-router-dom';
import authService from '../../services/authService'; // Import authService

function Navbar({ currentUser, onLogout }) { // Accept currentUser and onLogout props
  const handleLogout = () => {
    authService.logout();
    if (onLogout) {
      onLogout(null); // Notify App component that user has logged out
    }
  };

  return (
    <nav className="Navbar">
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/games">Videogiochi</NavLink>
      <NavLink to="/students">Studenti</NavLink>
      <NavLink to="/teams">Squadre</NavLink>
      <NavLink to="/teachers">Docenti</NavLink>
      <NavLink to="/matches">Partite</NavLink>
      <NavLink to="/bracket">Tabellone</NavLink> {/* Added Bracket Link */}

      <div className="AuthLinks">
        {currentUser ? (
          <>
            <span>Benvenuto, {currentUser.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
