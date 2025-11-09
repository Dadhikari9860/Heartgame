/**
 * Authentication Service
 *
 * Demonstrates Software Design Principles:
 * - Single Responsibility: Handles only authentication operations
 * - Low Coupling: Service layer separates business logic from UI components
 *
 * Demonstrates Virtual Identity:
 * - User registration and authentication
 * - Cookie-based session management
 * - User profile management
 *
 * Note: In a production environment, this would interact with a backend API.
 * For this assignment, we use localStorage to simulate authentication.
 */

// Simulated user database (in production, this would be a backend API)
const USERS_KEY = "heart_game_users";
const CURRENT_USER_KEY = "heart_game_current_user";

export const authService = {
  /**
   * Register a new user
   * Demonstrates Virtual Identity: Creating user accounts
   */
  async register(username, email, password) {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    // Check if username already exists
    if (users.find((u) => u.username === username)) {
      throw new Error("Username already exists");
    }

    // Check if email already exists
    if (users.find((u) => u.email === email)) {
      throw new Error("Email already exists");
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password: btoa(password), // Simple encoding (in production, use proper hashing)
      createdAt: new Date().toISOString(),
      profile: {
        avatar: null,
        bio: "",
        favoriteColor: "#667eea",
      },
    };

    // Save user
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Set current user (simulates cookie-based session)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  /**
   * Login user
   * Demonstrates Virtual Identity: Authentication and session creation
   */
  async login(username, password) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const user = users.find((u) => u.username === username);

    if (!user || btoa(password) !== user.password) {
      throw new Error("Invalid username or password");
    }

    // Set current user (simulates cookie-based session)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  /**
   * Logout user
   * Demonstrates Virtual Identity: Session termination
   */
  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  /**
   * Get current authenticated user
   * Demonstrates Virtual Identity: Session validation
   */
  getCurrentUser() {
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    if (!userJson) return null;

    const user = JSON.parse(userJson);
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  /**
   * Update user profile
   * Demonstrates Virtual Identity: Profile management
   */
  updateUserProfile(updatedUser) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const userIndex = users.findIndex((u) => u.id === updatedUser.id);

    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedUser };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
    }
  },
};
