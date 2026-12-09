# TaskFlow Architecture

## Overview
TaskFlow is a static single-page application. The browser loads the HTML shell, applies the stylesheet, and runs a small JavaScript application module. No external API or backend is required for this demonstration.

## Components
- **Presentation:** `index.html` contains the semantic page regions, dashboard cards, task lists, and accessible forms/dialogs.
- **Styling:** `styles.css` contains responsive layouts, theme tokens, component styles, and reduced-motion support.
- **Application state:** `script.js` owns task CRUD, filtering, profile preferences, dashboard metrics, and local persistence.
- **Persistence:** browser `localStorage` stores task records, profile display name, and theme preference on the current browser/device.

## State lifecycle
1. Load task records and profile preferences from local storage.
2. Render dashboard metrics and task views from the in-memory task array.
3. Apply user actions to the in-memory state.
4. Persist changed state to local storage.
5. Re-render the affected interface.

## Security and limitations
This is an educational authentication simulation, not a secure authentication system. There is no server, password storage, session service, or access control. Browser local storage is device/browser specific and should not be used for secrets.
