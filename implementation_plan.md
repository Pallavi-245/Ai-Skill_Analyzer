# Dashboard UI Enhancements Plan

The user requested two significant UI improvements for the React frontend: 
1. Moving Graph Analysis into a separate sidebar layout.
2. Implementing a global Dark / Light theme toggle.

## User Review Required

> [!IMPORTANT]  
> Please review these proposed structural changes to ensure they match your vision.

## Proposed Changes

### 1. Theme Provider & Tailwind Update 
- **Tailwind Config (`frontend/src/index.css`)**: Add dark mode utility variables (e.g. `--color-background-dark`, `--color-surface-dark`, etc.) to work seamlessly with Tailwind.
- **Theme Context (`frontend/src/context/ThemeContext.jsx`)**: [NEW] Create a new React Context to manage a global `theme` state (`light` or `dark`), which persists in localStorage and applies a `.dark` class to the HTML body.
- **Navbar Toggle (`frontend/src/components/Navbar.jsx`)**: Add a Sun/Moon icon button to swap the context.

### 2. Dashboard Layout Overhaul
- **Dashboard Refactor (`frontend/src/pages/Dashboard.jsx`)**: Change the fundamental layout structure.
  - The main column (left, ~70% width) will house the Strengths/Weaknesses cards, Target Roles, and AI Learning Roadmaps.
  - The **Sidebar** (right, ~30% width) will house the Pie Chart (Skill Balance) and Radar Graph (Domain Footprint), sticking to the screen as the user scrolls the roadmaps.
  - Transition from static CSS card classes to Tailwind `dark:` variants for seamless theme switching.

## Verification
- Verify the global theme toggle toggles colors fluidly via Framer Motion across all pages.
- Verify the Radar and Pie charts resize appropriately within the constrained Sidebar container.
