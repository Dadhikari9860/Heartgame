import React from "react";
import "./GameStats.css";

/**
 * Game Stats Component
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Displays only game statistics
 * - High Cohesion: All stats-related UI in one component
 * - Low Coupling: Receives data as props, doesn't know where it comes from
 *
 * Demonstrates Event-Driven Programming:
 * - Responds to pause button click event
 */
const GameStats = ({ score, level, lives, timeLeft, isPaused, onPause }) => {
  return (
    <div className="game-stats">
      <div className="stat-item">
        <span className="stat-label">Score</span>
        <span className="stat-value">{score}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Level</span>
        <span className="stat-value">{level}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Lives</span>
        <span className="stat-value">❤️ {lives}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Time</span>
        <span className={`stat-value ${timeLeft <= 10 ? "time-warning" : ""}`}>
          {timeLeft}s
        </span>
      </div>
      <button
        onClick={onPause}
        className={`pause-button ${isPaused ? "paused" : ""}`}
      >
        {isPaused ? "▶ Resume" : "⏸ Pause"}
      </button>
    </div>
  );
};

export default GameStats;
