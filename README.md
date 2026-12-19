# CareVista

A responsive medical appointment directory built with React and Vite. Browse specialists, search and filter by city or specialty, view profiles, book visits, reschedule and cancel appointments.

## Download and run locally

### Requirements

- Node.js 20.19+ or 22.12+ and npm
- Git if you prefer cloning

### Download

On the [GitHub repository](https://github.com/amarmeky147/CareVista-Medical-App), select **Code → Download ZIP**, then extract the archive. Open a terminal in the extracted project folder containing `package.json`.

Alternatively, clone the repository:

```bash
git clone https://github.com/amarmeky147/CareVista-Medical-App.git
cd CareVista-Medical-App
```

### Start the app

From the project folder, run:

```bash
npm install
npm start
```

Open the Local URL printed by Vite, usually http://localhost:5173. The start command launches both Vite and JSON Server. The API is available at http://localhost:3001. No environment file is required for local use.

Keep the terminal running while using the app. Press Ctrl+C to stop both services. If ports 5173 or 3001 are already in use, stop the other local instance first.

Appointments are saved in `db.json`. Use fictional patient details for demonstrations. To run services separately, use `npm run api` and `npm run dev` in two terminals.

## Configuration

Copy `.env.example` to `.env` to override `VITE_API_URL` if needed. Never place secrets in Vite environment variables.

## Structure

- `src/App.jsx` contains the directory, pagination and routes.
- `src/ClinicPages.jsx` contains lazily loaded profiles and appointment pages.
- `src/shared.jsx` contains shared display components.
- `src/store.js` manages API state and appointment operations with Zustand.
- `src/api.js` configures the Axios client.
- `src/styles.css` contains responsive styles.
- `db.json` provides sample doctors and appointment storage.

## Bonus features

- Favorites: save doctors using the heart button and browse them from Favorites.
- Light and dark themes: use the theme button in the navigation bar.
- Debounced search: results update 300 ms after typing stops.
- Pagination: 24 sample doctors, eight per page, with filter resets.
- Skeleton loading: placeholder cards appear while doctors load.
- Animations: animated page exit and entry transitions, animated menu opening, card hover effects and loading shimmer respect reduced-motion preferences.
- Filter menus support keyboard navigation, selection and Escape.
- Lazy loading: appointment and profile pages load on demand, and doctor images use native lazy loading.
- Favorites and theme preferences persist in browser local storage through Zustand.

## Checks

Run `npm run build` to create the production bundle. For local preview, run `npm run preview` alongside `npm run api`. The app uses browser history routes. A deployment must serve the app entry point for unknown paths and provide a reachable API. GitHub Pages alone cannot run JSON Server.

## Demo guide

Open Doctors, search and filter, select a profile, book a visit, then open Appointments to reschedule or cancel. Try submitting an incomplete form to see validation. Stop the API to see the error state and retry after restarting it.

## AI assistance

OpenAI Codex assisted with initial project scaffolding, React components, styling and documentation. Review and demonstrate the implementation in your own words.
