import React, { createContext, useContext, useState, useCallback } from "react";
import { gameService } from "../services/gameService";

/**
 * Game Context
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Manages only game state
 * - High Cohesion: All game-related state and logic in one place
 * - Low Coupling: Game components depend on context interface, not implementation
 *
 * Demonstrates Event-Driven Programming:
 * - State changes trigger re-renders in subscribed components
 * - Callbacks for game events (score updates, game over, etc.)
 */
const GameContext = createContext(null);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within GameProvider");
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    score: 0,
    level: 1,
    lives: 3,
    isPlaying: false,
    isPaused: false,
    gameHistory: [],
  });

  const startGame = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      score: 0,
      level: 1,
      lives: 3,
      isPlaying: true,
      isPaused: false,
    }));
  }, []);

  const pauseGame = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
    }));
  }, []);

  const endGame = useCallback(() => {
    setGameState((prev) => {
      const newHistory = [
        ...prev.gameHistory,
        {
          score: prev.score,
          level: prev.level,
          date: new Date().toISOString(),
        },
      ];

      // Save to localStorage (demonstrates interoperability with browser storage)
      gameService.saveGameHistory(newHistory);

      return {
        ...prev,
        isPlaying: false,
        isPaused: false,
        gameHistory: newHistory,
      };
    });
  }, []);

  const updateScore = useCallback((points) => {
    setGameState((prev) => {
      const newScore = prev.score + points;
      const newLevel = Math.floor(newScore / 100) + 1;
      return {
        ...prev,
        score: newScore,
        level: newLevel,
      };
    });
  }, []);

  const loseLife = useCallback(() => {
    setGameState((prev) => {
      const newLives = prev.lives - 1;
      if (newLives <= 0) {
        endGame();
        return { ...prev, lives: 0 };
      }
      return { ...prev, lives: newLives };
    });
  }, [endGame]);

  const value = {
    gameState,
    startGame,
    pauseGame,
    endGame,
    updateScore,
    loseLife,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
