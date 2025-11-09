import React, { useState, useEffect, useCallback } from "react";
import { useGame } from "../contexts/GameContext";
import { useAuth } from "../contexts/AuthContext";
import { gameService } from "../services/gameService";
import GameStats from "../components/game/GameStats";
import QuestionCard from "../components/game/QuestionCard";
import GameOverModal from "../components/game/GameOverModal";
import "./Game.css";

/**
 * Game Page Component
 *
 * Demonstrates Event-Driven Programming:
 * - User interaction events (button clicks, answer selection)
 * - Timer events (setInterval for game timing)
 * - Game state change events (score updates, level progression)
 * - Lifecycle events (useEffect for component mounting/unmounting)
 *
 * Demonstrates Software Design Principles:
 * - High Cohesion: All game logic and UI in one component
 * - Low Coupling: Uses context and services, doesn't know implementation details
 *
 * Demonstrates Interoperability:
 * - Fetches questions from Heart Game API
 * - Submits scores to leaderboard service
 */
const Game = () => {
  const { gameState, startGame, endGame, updateScore, loseLife, pauseGame } =
    useGame();
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  // Load new question
  const loadQuestion = useCallback(async () => {
    setIsLoading(true);
    try {
      const question = await gameService.generateQuestion();
      setCurrentQuestion(question);
      setTimeLeft(30);
      setSelectedAnswer(null);
      setShowResult(false);
    } catch (error) {
      console.error("Error loading question:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Start game
  const handleStartGame = () => {
    setIsGameOver(false);
    startGame();
    loadQuestion();
  };

  // Handle answer selection
  const handleAnswerSelect = (answer) => {
    if (showResult || !gameState.isPlaying || gameState.isPaused || isGameOver)
      return;

    const numericAnswer = parseInt(answer, 10);
    setSelectedAnswer(numericAnswer);
    setShowResult(true);

    // Check if answer is correct
    if (numericAnswer === currentQuestion.answer) {
      // Correct answer - continue game
      // If answer is 0 (no hearts on screen), add 0 points to score
      // If answer > 0, award points based on time left
      const points =
        currentQuestion.answer === 0
          ? 0 // No points for 0 hearts, but game continues
          : Math.floor(timeLeft / 3) + 10; // Normal scoring for hearts > 0

      // Add points (will be 0 if answer was 0)
      updateScore(points);

      // Continue to next question - don't end game
      setTimeout(() => {
        if (!isGameOver) {
          loadQuestion();
        }
      }, 2000);
    } else {
      // Wrong answer - end game immediately (regardless of whether correct answer was 0 or not)
      setIsGameOver(true);
      endGame();
      // Submit score to leaderboard
      if (user) {
        gameService.submitScore(
          user.username,
          gameState.score,
          gameState.level
        );
      }
    }
  };

  // Handle pause/resume
  const handlePause = () => {
    pauseGame();
  };

  // Timer effect
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || showResult || isGameOver)
      return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time's up - end game immediately
          setIsGameOver(true);
          endGame();
          // Submit score to leaderboard
          if (user) {
            gameService.submitScore(
              user.username,
              gameState.score,
              gameState.level
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [
    gameState.isPlaying,
    gameState.isPaused,
    showResult,
    isGameOver,
    endGame,
    user,
    gameState.score,
    gameState.level,
  ]);

  if (!gameState.isPlaying) {
    return (
      <div className="game-container">
        <div className="game-start-screen">
          <h2>❤️ Heart Game</h2>
          <p>Answer questions correctly to earn points!</p>
          <button onClick={handleStartGame} className="game-start-button">
            Start Game
          </button>
          {gameState.gameHistory.length > 0 && (
            <div className="game-history">
              <h3>Your Recent Scores</h3>
              <ul>
                {gameState.gameHistory
                  .slice(-5)
                  .reverse()
                  .map((game, idx) => (
                    <li key={idx}>
                      Score: {game.score} | Level: {game.level}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
        {gameState.gameHistory.length > 0 && gameState.lives === 0 && (
          <GameOverModal score={gameState.score} level={gameState.level} />
        )}
      </div>
    );
  }

  return (
    <div className={`game-container ${isGameOver ? "blurred" : ""}`}>
      <GameStats
        score={gameState.score}
        level={gameState.level}
        lives={gameState.lives}
        timeLeft={timeLeft}
        isPaused={gameState.isPaused || isGameOver}
        onPause={handlePause}
      />

      {isLoading ? (
        <div className="game-loading">Loading question...</div>
      ) : currentQuestion ? (
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          onAnswerSelect={handleAnswerSelect}
          disabled={gameState.isPaused || isGameOver}
        />
      ) : (
        <div className="game-error">
          Error loading question. Please try again.
        </div>
      )}

      {isGameOver && (
        <GameOverModal score={gameState.score} level={gameState.level} />
      )}
    </div>
  );
};

export default Game;
