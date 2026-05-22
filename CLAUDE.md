# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

- **Start dev server**: `npm run dev`
- **Build for production**: `npm run build`
- **Lint code**: `npm run lint`
- **Preview production build**: `npm run preview`
- **Install dependencies**: `npm install`

## Code Architecture

### High-Level Structure

```
src/
├── App.jsx          # Main application component
├── main.jsx         # Entry point with React root
├── assets/
│   ├── Home/         # Landing page components
│   │   ├── Components/ # Reusable UI components
│   │   └── Home.jsx   # Landing page container
│   ├── Dashboard/     # Restaurant browsing interface
│   │   ├── Components/ # Dashboard UI components
│   │   └── Dash.jsx   # Dashboard container
│   ├── context/       # Context API providers (MyContext.js)
│   └── Data/         # Static data files

├── pics/            # Image assets
└── index.css        # Global styles
```

### Key Implementation Details
1. **State Management**: Uses React Context API (MyContext.js) for global state
2. **UI Components**: Heavily uses Tailwind CSS with components organized by feature (Home/Dashboard)
3. **Navigation**: Basic client-side routing with react-router-dom (see [routing plan](i-want-you-setup-tingly-pancake.md))
4. **Folder Structure**: Feature-based organization with assets folder containing all UI components

## Important Notes

1. **Routing Implementation**: The project uses client-side routing - all routes should be defined in App.jsx using react-router-dom
2. **Component Organization**: Components are organized by feature (Home vs Dashboard) rather than by type (all buttons together, etc.)
3. **Context Usage**: MyContext.js provides global state to the entire app - check this context for data sharing needs
4. **Navigation Links**: Key navigation points:
   - Home → Dashboard via logo or "Explore" button
   - Dashboard → Home via logo link
5. **Dependencies**: Uses modern React (18.2.x) with Vite as the build tool and Tailwind for styling

## From README.md

This is a Zomato clone built with React, Vite, and Tailwind CSS. The application features a home page with search functionality and a dashboard for browsing restaurants by category (delivery, dining, nightlife). State is managed through React Context API and routing is implemented with react-router-dom.

## Cursor Rules

No Cursor rules found in `.cursor` directory. No GitHub Copilot instructions found in `.github/`.