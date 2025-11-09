import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "../game/loading.css";

/**
 * Protected Route Component
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Handles only route protection logic
 * - High Cohesion: All authentication-related routing logic in one place
 *
 * Demonstrates Virtual Identity:
 * - Route protection based on authentication status
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
