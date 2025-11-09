import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { gameService } from "../services/gameService";
import "./Leaderboard.css";

/**
 * Leaderboard Page Component
 *
 * Demonstrates Event-Driven Programming:
 * - Component lifecycle events (useEffect for data loading)
 * - Refresh button click events
 *
 * Demonstrates Interoperability:
 * - Fetches leaderboard data from service (which could call external API)
 * - Displays data from external source
 */
const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await gameService.getLeaderboard(20);
      setLeaderboard(data);
    } catch (error) {
      console.error("Error loading leaderboard:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const getRankIcon = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-card">
        <div className="leaderboard-header">
          <h2>🏆 Leaderboard</h2>
          <button
            onClick={loadLeaderboard}
            className="refresh-button"
            disabled={loading}
          >
            {loading ? "Loading..." : "🔄 Refresh"}
          </button>
        </div>

        {loading ? (
          <div className="loading-message">Loading leaderboard...</div>
        ) : leaderboard.length === 0 ? (
          <div className="empty-message">
            No scores yet. Be the first to play!
          </div>
        ) : (
          <div className="leaderboard-table">
            <div className="leaderboard-row header">
              <div className="rank-col">Rank</div>
              <div className="username-col">Username</div>
              <div className="score-col">Score</div>
              <div className="level-col">Level</div>
              <div className="date-col">Date</div>
            </div>
            {leaderboard.map((entry, index) => (
              <div
                key={entry.id}
                className={`leaderboard-row ${
                  user && entry.username === user.username ? "current-user" : ""
                }`}
              >
                <div className="rank-col">{getRankIcon(index + 1)}</div>
                <div className="username-col">{entry.username}</div>
                <div className="score-col">{entry.score}</div>
                <div className="level-col">{entry.level}</div>
                <div className="date-col">
                  {new Date(entry.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
