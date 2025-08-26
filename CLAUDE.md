# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev`
- **Build for production**: `tsc -b && vite build` (or `npm run build`)
- **Lint code**: `npm run lint`
- **Preview production build**: `npm run preview`

## Project Architecture

This is a React Monopoly-style board game called "Business Empire" built with modern web technologies:

### Tech Stack
- **Framework**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.2 with SWC for fast refresh
- **Styling**: Tailwind CSS 4.1.12 with Vite plugin
- **Icons**: Lucide React for UI icons
- **Linting**: ESLint 9 with TypeScript support

### Code Structure
- **Main Component**: `src/App.tsx` - Contains the entire game logic as a single component
- **Entry Point**: `src/main.tsx` - Standard React app entry point
- **Styles**: `src/index.css` and `src/App.css` for global styles

### Game Architecture
The application is structured as a single large React component (`MonopolyGame`) that manages:

- **Game State**: Setup, playing, and ended states
- **Board Generation**: Dynamic 36-space board with countries, cities, beaches, and special spaces
- **Player Management**: Up to 6 players with positions, money, properties, and effects
- **Property System**: Buying, building, rent calculation with monopoly bonuses
- **Special Mechanics**: Luck cards, World Cup bonuses, teleportation, prison system

### Key Game Constants
- `COUNTRIES`: 8 countries with 2 cities each and color coding
- `BEACHES`: 4 beach properties as premium locations  
- `LUCK_CARDS`: Various effects including movement, money, and rent modifiers
- `BOARD_SPACES`: 36-space board generated dynamically in quadrilateral format

### Component Structure
- `GameBoard`: Renders the visual board with spaces and player positions
- `PlayerPanel`: Shows player stats, money, properties, and win conditions
- `GameLog`: Displays recent game events
- `DiceIcon`: Renders dice with appropriate icons

### Win Conditions
- Own 3 complete country monopolies
- Own all 4 beach properties

The codebase uses modern React patterns with hooks and is styled with Tailwind CSS for responsive design.