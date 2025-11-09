import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Home.css";

/**
 * Home Page Component
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Displays landing page content
 * - Low Coupling: Uses context for auth state without knowing implementation
 */
const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="home-title">❤️ Heart Game</h1>
        <p className="home-subtitle">
          A React.js implementation demonstrating software design principles,
          event-driven programming, interoperability, and virtual identity
        </p>
        <div className="home-features">
          <div className="feature-card">
            <h3>🎯 Software Design Principles</h3>
            <p>Low coupling and high cohesion throughout the codebase</p>
          </div>
          <div className="feature-card">
            <h3>⚡ Event-Driven Programming</h3>
            <p>Interactive game with event handlers and state management</p>
          </div>
          <div className="feature-card">
            <h3>🔗 Interoperability</h3>
            <p>API integration with Heart Game API and external services</p>
          </div>
          <div className="feature-card">
            <h3>👤 Virtual Identity</h3>
            <p>User authentication, profiles, and session management</p>
          </div>
        </div>
        {isAuthenticated ? (
          <Link to="/game" className="home-button primary">
            Start Playing
          </Link>
        ) : (
          <div className="home-actions">
            <Link to="/register" className="home-button primary">
              Get Started
            </Link>
            <Link to="/login" className="home-button secondary">
              Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
