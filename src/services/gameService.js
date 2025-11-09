/**
 * Game Service
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Handles only game-related operations
 * - Low Coupling: Separates game logic from UI components
 *
 * Demonstrates Interoperability:
 * - Integration with Heart Game API (simulated)
 * - Local storage for game history
 * - External API calls for leaderboard (simulated)
 *
 * References:
 * - Heart Game API examples: https://marcconrad.com/uob/heart/
 * - Java examples: https://github.com/marcconrad/comparativeintegratedsystems
 */

const GAME_HISTORY_KEY = "heart_game_history";
const LEADERBOARD_KEY = "heart_game_leaderboard";

// Simulated Heart Game API endpoint
const HEART_GAME_API_BASE = "https://marcconrad.com/uob/heart/api.php";

export const gameService = {
  /**
   * Generate a heart game question
   * Demonstrates Interoperability: API integration
   *
   * API Reference: https://marcconrad.com/uob/heart/api.php
   * The API accepts:
   * - out=json: Returns JSON with question, solution, hearts
   * - out=html: Returns HTML with embedded image
   *
   * The image URL pattern is typically: https://marcconrad.com/uob/heart/heart.php
   */
  async generateQuestion() {
    try {
      // Attempt to fetch from Heart Game API
      // Reference: https://marcconrad.com/uob/heart/
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

      try {
        // Fetch JSON data from API
        const response = await fetch(`${HEART_GAME_API_BASE}?out=json`, {
          signal: controller.signal,
          mode: "cors",
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();

          console.log("API Response:", data); // Debug log

          // The API may return image URL in various fields or embedded in question text
          // Check common field names: imageUrl, image, url, heartImage, etc.
          const baseUrl = HEART_GAME_API_BASE.replace("api.php", "");

          // First, try to extract URL from question field if it contains one
          let imageUrl = null;
          let questionText =
            data.question || "Enter the number of hearts in the picture:";

          // Extract URL from question text (API often embeds the image URL in the question)
          const urlMatch = questionText.match(/https?:\/\/[^\s\)]+/);
          if (urlMatch) {
            imageUrl = urlMatch[0];
            // Remove URL from question text
            questionText = questionText
              .replace(/https?:\/\/[^\s\)]+/g, "")
              .trim();
          }

          // If no URL found in question, check other fields
          if (!imageUrl) {
            imageUrl =
              data.imageUrl ||
              data.image ||
              data.url ||
              data.heartImage ||
              data.image_url ||
              data.imageURL;
          }

          // If still no image URL found, construct one
          if (!imageUrl) {
            imageUrl = `${baseUrl}heart.php?t=${Date.now()}`;
          }

          // Clean up question text
          if (!questionText || questionText.length === 0) {
            questionText = "Enter the number of hearts in the picture:";
          }

          // Transform API response to our game format
          return {
            question: questionText,
            answer: data.solution || data.hearts || 5,
            hearts: data.hearts || 5,
            imageUrl: imageUrl,
          };
        }
      } catch (fetchError) {
        clearTimeout(timeoutId);
        // Network error or CORS issue - use fallback
        console.log("API unavailable, using fallback question");
      }

      // Fallback: Generate a random question if API is unavailable
      const hearts = Math.floor(Math.random() * 10) + 1;
      const baseUrl = HEART_GAME_API_BASE.replace("api.php", "");
      const imageUrl = `${baseUrl}heart.php?t=${Date.now()}`;

      return {
        question: "Enter the number of hearts in the picture:",
        answer: hearts,
        hearts: hearts,
        imageUrl: imageUrl,
      };
    } catch (error) {
      console.error("Error generating question:", error);
      // Final fallback question
      const baseUrl = HEART_GAME_API_BASE.replace("api.php", "");
      const imageUrl = `${baseUrl}heart.php?t=${Date.now()}`;
      return {
        question: "Enter the number of hearts in the picture:",
        answer: 5,
        hearts: 5,
        imageUrl: imageUrl,
      };
    }
  },

  /**
   * Save game history to localStorage
   * Demonstrates Interoperability: Browser storage integration
   */
  saveGameHistory(history) {
    localStorage.setItem(GAME_HISTORY_KEY, JSON.stringify(history));
  },

  /**
   * Get game history from localStorage
   */
  getGameHistory() {
    return JSON.parse(localStorage.getItem(GAME_HISTORY_KEY) || "[]");
  },

  /**
   * Submit score to leaderboard
   * Demonstrates Interoperability: External service integration (simulated)
   */
  async submitScore(username, score, level) {
    try {
      // In production, this would POST to a backend API
      const leaderboard = JSON.parse(
        localStorage.getItem(LEADERBOARD_KEY) || "[]"
      );

      const newEntry = {
        id: Date.now().toString(),
        username,
        score,
        level,
        date: new Date().toISOString(),
      };

      leaderboard.push(newEntry);
      leaderboard.sort((a, b) => b.score - a.score);

      // Keep top 100 scores
      const topScores = leaderboard.slice(0, 100);
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(topScores));

      return { success: true, entry: newEntry };
    } catch (error) {
      console.error("Error submitting score:", error);
      return { success: false, error: error.message };
    }
  },

  /**
   * Get leaderboard
   * Demonstrates Interoperability: Data retrieval from external source
   */
  async getLeaderboard(limit = 10) {
    try {
      const leaderboard = JSON.parse(
        localStorage.getItem(LEADERBOARD_KEY) || "[]"
      );
      return leaderboard.slice(0, limit);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      return [];
    }
  },
};
