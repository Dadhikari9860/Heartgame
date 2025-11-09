import React from "react";
import { useNavigate } from "react-router-dom";
import "./GameOverModal.css";

/**
 * Game Over Modal Component
 *
 * Demonstrates Event-Driven Programming:
 * - Button click events for navigation
 * - Modal display based on game state
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Displays only game over information
 * - High Cohesion: All game over UI in one component
 */
const GameOverModal = ({ score, level }) => {
  const navigate = useNavigate();

  const handlePlayAgain = () => {
    window.location.reload(); // Simple way to reset game state
  };

  const handleViewLeaderboard = () => {
    navigate("/leaderboard");
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Game Over!</h2>
        <div className="modal-stats">
          <div className="modal-stat">
            <span className="modal-stat-label">Final Score</span>
            <span className="modal-stat-value">{score}</span>
          </div>
          <div className="modal-stat">
            <span className="modal-stat-label">Level Reached</span>
            <span className="modal-stat-value">{level}</span>
          </div>
        </div>
        <div className="modal-actions">
          <button onClick={handlePlayAgain} className="modal-button primary">
            Play Again
          </button>
          <button
            onClick={handleViewLeaderboard}
            className="modal-button secondary"
          >
            View Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
