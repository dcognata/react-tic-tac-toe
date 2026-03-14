# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn start        # Dev server (localhost:3000)
yarn build        # Production build
yarn test         # Run tests (jsdom environment)
```

To run a single test file: `yarn test -- --testPathPattern=<filename>`

## Architecture

This is a **Tic Tac Toe** game built with Create React App (JavaScript, not TypeScript). It follows the React official tutorial structure.

- **`src/index.js`** — Entry point, mounts `<Board>` to `#root`
- **`src/App.js`** — All game logic: `Board` (main component managing game state via `useState`) and `Square` (reusable button)
- **`src/styles.css`** — Game board and square styles

State is managed locally in `Board` with a single `squares` array (9 elements). No external state management library.

**Tooling:** react-scripts v5 handles webpack, Babel, Jest, and ESLint — no custom config files needed.