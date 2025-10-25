# Tic Tac Toe Game

A modern, accessible browser-based Tic-Tac-Toe game with an unbeatable AI opponent.

## Features

- **Two Game Modes**: Human vs Human or Human vs AI
- **Unbeatable AI**: Uses minimax algorithm with alpha-beta pruning
- **Accessibility**: Full keyboard navigation and screen reader support
- **Modern UI**: Dark theme with smooth animations
- **Score Tracking**: Persistent scores across sessions
- **Responsive Design**: Works on desktop and mobile

## Quick Start

### Run the Game

```bash
# Install dependencies (first time only)
npm install

# Start the game
python3 -m http.server 5173
# OR: npx http-server -p 5173

# Open in browser
open http://localhost:5173
```

### Run Tests

```bash
# Install Playwright browsers (first time only)
npm run install-browsers

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed
```

## Game Controls

- **Click or Tab + Enter/Space**: Place your mark
- **Reset Round**: Start a new game
- **Two players / Play vs AI (O)**: Toggle game mode
- **Clear Scores**: Reset scoreboard

## Technical Details

- **Vanilla JavaScript**: No frameworks, pure HTML/CSS/JS
- **Minimax Algorithm**: AI uses minimax with alpha-beta pruning
- **Local Storage**: Scores and mode persist across sessions
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## File Structure

```
Tic Tac Toe/
├── index.html          # Main HTML structure
├── styles.css          # Modern dark theme styling
├── app.js             # Game logic and AI
├── package.json       # Dependencies and scripts
├── playwright.config.js # Test configuration
└── tests/
    └── game.spec.js   # Playwright tests
```

## Testing

The test suite verifies:
- AI never loses (only draws or AI wins)
- Game reset functionality
- Proper UI state management

Run `npm test` to execute all tests.

## Deploy

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings → Pages
3. Source: Deploy from a branch
4. Branch: main, folder: / (root)
5. Your game will be live at `https://username.github.io/repository-name`

### Vercel (Drag & Drop)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Drag and drop your `Tic Tac Toe` folder
4. Vercel will automatically deploy and give you a live URL

### Manual Static Hosting

Upload these files to any static hosting service:
- `index.html`
- `styles.css` 
- `app.js`

No build process required - it's pure vanilla JavaScript!
