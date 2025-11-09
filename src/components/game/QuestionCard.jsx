import React, { useState, useEffect } from "react";
import "./QuestionCard.css";

/**
 * Question Card Component
 *
 * Demonstrates Event-Driven Programming:
 * - Input field change events (onChange handler)
 * - Form submission events (onSubmit handler)
 * - Visual feedback based on answer correctness
 * - Conditional rendering based on game state
 * - Lifecycle events (useEffect to reset input on new question)
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Displays only question and answer input
 * - High Cohesion: All question-related UI in one component
 * - Low Coupling: Receives data and callbacks as props
 *
 * Demonstrates Interoperability:
 * - Displays image from Heart Game API
 */
const QuestionCard = ({
  question,
  selectedAnswer,
  showResult,
  onAnswerSelect,
  disabled,
}) => {
  const [inputValue, setInputValue] = useState("");

  // Reset input when new question loads
  useEffect(() => {
    if (question && !showResult) {
      setInputValue("");
    }
  }, [question, showResult]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    // Allow non-negative integers (including 0)
    if (value === "" || /^\d+$/.test(value)) {
      setInputValue(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Allow 0 as a valid answer (check if inputValue is not empty, including "0")
    if (inputValue !== "" && !disabled && !showResult) {
      const answer = parseInt(inputValue, 10);
      // Ensure answer is a valid number (including 0)
      if (!isNaN(answer) && answer >= 0) {
        onAnswerSelect(answer);
      }
    }
  };

  const isCorrect =
    selectedAnswer !== null && selectedAnswer === question.answer;

  return (
    <div className="question-card">
      <h2 className="game-title">The Heart Game</h2>

      {/* Display heart image from API */}
      <div className="heart-image-container">
        {question.imageUrl ? (
          <>
            <img
              src={question.imageUrl}
              alt="Heart puzzle"
              className="heart-image"
              onError={(e) => {
                // Fallback if image fails to load
                console.error("Image failed to load:", question.imageUrl);
                e.target.style.display = "none";
              }}
              onLoad={() => {
                console.log("Image loaded successfully:", question.imageUrl);
              }}
            />
            {/* Fallback placeholder - hidden by default, shown if image fails */}
            <div
              className="heart-image-placeholder"
              style={{ display: "none" }}
            >
              {Array.from({ length: question.hearts || 5 }, (_, i) => (
                <span key={i} className="heart-icon">
                  ❤️
                </span>
              ))}
            </div>
          </>
        ) : (
          <div className="heart-image-placeholder">
            {Array.from({ length: question.hearts || 5 }, (_, i) => (
              <span key={i} className="heart-icon">
                ❤️
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Question prompt */}
      <div className="question-prompt">
        <p className="quest-ready">Quest is ready.</p>
        <p className="question-text">{question.question}</p>
      </div>

      {/* Answer input form */}
      <form onSubmit={handleSubmit} className="answer-form">
        <div className="input-container">
          <input
            type="number"
            min="0"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Enter number (0 if no hearts)"
            className={`answer-input ${
              showResult ? (isCorrect ? "correct" : "incorrect") : ""
            }`}
            disabled={disabled || showResult}
            autoFocus
          />
          <button
            type="submit"
            className="submit-button"
            disabled={disabled || showResult || inputValue === ""}
          >
            Submit
          </button>
        </div>
      </form>

      {/* Result message */}
      {showResult && (
        <div
          className={`result-message ${isCorrect ? "correct" : "incorrect"}`}
        >
          {isCorrect ? (
            <span className="correct-message">✓ Correct! Well done!</span>
          ) : (
            <span className="incorrect-message">
              ✗ Incorrect. The correct answer is {question.answer}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
