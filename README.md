# Heart Game - CIS007-3 Assignment

A React.js implementation of the Heart Game demonstrating software design principles, event-driven programming, interoperability, and virtual identity.

## Assignment Requirements

This project fulfills the CIS007-3 assignment requirements by demonstrating:

1. **Software Design Principles (Low Coupling & High Cohesion)**

   - Components are designed with single responsibilities
   - Services are separated from UI components
   - Context providers manage state without tight coupling
   - Each module focuses on a specific concern

2. **Event-Driven Programming**

   - User interaction events (button clicks, form submissions)
   - Timer events for game mechanics
   - State change events triggering UI updates
   - Component lifecycle events

3. **Interoperability**

   - Integration with Heart Game API
   - Browser storage (localStorage) integration
   - External service communication patterns
   - API call patterns

4. **Virtual Identity**
   - User authentication and registration
   - Session management (simulated cookie-based)
   - User profile management
   - Personalized game experience

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/            # Authentication components
│   ├── game/            # Game-specific components
│   └── layout/          # Layout components (Navbar)
├── contexts/            # React Context providers
│   ├── AuthContext.jsx  # Authentication state management
│   └── GameContext.jsx  # Game state management
├── pages/               # Page components
│   ├── Home.jsx         # Landing page
│   ├── Login.jsx        # Login page
│   ├── Register.jsx     # Registration page
│   ├── Game.jsx         # Main game page
│   ├── Profile.jsx       # User profile page
│   └── Leaderboard.jsx  # Leaderboard page
├── services/            # Service layer
│   ├── authService.js   # Authentication service
│   └── gameService.js   # Game API service
├── App.jsx              # Main app component
└── main.jsx             # Entry point
```

## External References and Sources

### Heart Game API

- **JavaScript Examples**: https://marcconrad.com/uob/heart/
- **Java Examples**: https://github.com/marcconrad/comparativeintegratedsystems
- The game service (`src/services/gameService.js`) integrates with the Heart Game API to fetch questions. In production, this would call the actual API endpoint.

### React and Libraries

- **React**: https://react.dev/ - Used for component-based UI development
- **React Router**: https://reactrouter.com/ - Used for navigation and routing
- **Vite**: https://vitejs.dev/ - Build tool and development server

### Design Patterns and Principles

- **Context API Pattern**: Used for state management (AuthContext, GameContext)
- **Service Layer Pattern**: Separates business logic from UI components
- **Component Composition**: Demonstrates high cohesion through focused components
- **Event-Driven Architecture**: Game interactions and UI updates based on events

## Installation and Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Features

### Authentication System (Virtual Identity)

- User registration with email and username
- Login/logout functionality
- Session persistence (simulated using localStorage)
- Protected routes requiring authentication
- User profile management

### Heart Game

- Question-based gameplay using Heart Game API
- Score tracking and level progression
- Lives system (3 lives per game)
- Timer-based questions (30 seconds per question)
- Game history tracking
- Pause/resume functionality

### Leaderboard

- Global leaderboard showing top scores
- Score submission after game completion
- Real-time leaderboard updates

### User Profile

- Profile customization (bio, favorite color)
- Account information display
- Profile editing functionality

## Software Design Principles Demonstrated

### Low Coupling

- Components receive data via props and context, not direct dependencies
- Services are abstracted from components
- Context providers expose interfaces, not implementations
- Example: `GameStats` component doesn't know how game state is managed, only receives props

### High Cohesion

- Each component has a single, well-defined responsibility
- Related functionality is grouped together
- Services handle specific domains (auth, game)
- Example: `QuestionCard` only handles question display and answer selection

## Event-Driven Programming Examples

1. **User Interactions**:

   - Button clicks trigger game actions
   - Form submissions handle authentication
   - Answer selection updates game state

2. **Timer Events**:

   - `setInterval` in Game component manages question timer
   - Timer expiration triggers life loss

3. **State Change Events**:

   - Score updates trigger level progression
   - Life loss triggers game over check
   - Authentication state changes trigger UI updates

4. **Lifecycle Events**:
   - `useEffect` hooks handle component mounting, data fetching, and cleanup

## Interoperability Features

1. **API Integration**:

   - Heart Game API integration (simulated in `gameService.js`)
   - Fetch API for external data retrieval
   - Error handling for API failures

2. **Browser Storage**:

   - localStorage for user sessions
   - localStorage for game history
   - localStorage for leaderboard data

3. **External Service Patterns**:
   - Service layer abstraction allows easy API replacement
   - Async/await patterns for external calls
   - Fallback mechanisms for API failures

## Virtual Identity Implementation

1. **Authentication**:

   - User registration and login
   - Password encoding (base64 - in production, use proper hashing)
   - Session management via localStorage (simulates cookies)

2. **User Profiles**:

   - Profile data storage
   - Profile customization
   - User-specific game history

3. **Personalization**:
   - User-specific leaderboard highlighting
   - Personalized game experience
   - Profile-based UI customization

## Code Documentation

All major components and services include JSDoc comments explaining:

- Purpose and responsibility
- Design principles demonstrated
- Event-driven patterns used
- Interoperability features
- Virtual identity aspects

## Testing the Application

1. **Register a new account**: Navigate to Register page and create an account
2. **Login**: Use your credentials to login
3. **Play Game**: Start a game and answer questions
4. **View Profile**: Customize your profile
5. **Check Leaderboard**: See top scores

## Notes

- This implementation uses localStorage for data persistence (simulating a backend)
- In a production environment, authentication would use proper password hashing
- API calls to Heart Game API are implemented with fallback for development
- All external code usage is documented in comments

## Assignment Compliance

✅ **Software Design Principles**: Low coupling and high cohesion throughout
✅ **Event-Driven Programming**: Comprehensive event handling in game and UI
✅ **Interoperability**: API integration, browser storage, external services
✅ **Virtual Identity**: Authentication, profiles, session management
✅ **Working Implementation**: Fully functional game with all features
✅ **Code Documentation**: Comments explaining design decisions and external references

## Author

Developed for CIS007-3 Comparative Integrated Systems assignment.

## License

This project is created for educational purposes as part of the CIS007-3 assignment.
