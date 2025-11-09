import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Navbar.css";

/**
 * Navigation Bar Component
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Handles only navigation UI
 * - High Cohesion: All navigation-related logic in one component
 * - Low Coupling: Uses context for auth state, doesn't know implementation details
 */
const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          ❤️ Heart Game
        </Link>
        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <Link to="/game" className="navbar-link">
                Play Game
              </Link>
              <Link to="/leaderboard" className="navbar-link">
                Leaderboard
              </Link>
              <Link to="/profile" className="navbar-link">
                Profile
              </Link>
              <span className="navbar-user">Welcome, {user?.username}</span>
              <button onClick={handleLogout} className="navbar-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
