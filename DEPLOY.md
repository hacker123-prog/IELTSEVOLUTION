# Deployment & CI Checklist

## Build
- Use `npm run build` for CI (it sets NODE_OPTIONS and disables source maps).
- For local builds with source maps: `NODE_OPTIONS=--max_old_space_size=12288 npm run build:local` (ensure runner has sufficient memory).

## Environment
- Set `REACT_APP_API_URL` to your backend URL (e.g., `https://api.example.com/api`) in CI/hosting environment.
- Configure SSL (HTTPS) and redirect HTTP → HTTPS.

## Backend
- Start backend: `node backend/server.js` (or use a process manager like PM2).
- Ensure `src/Entities/*.json` are writable by the server process (permissions).

## SPA routing
- If hosting as static files, ensure you configure a fallback to `index.html` for client-side routes (most static hosts have a setting for SPA rewrites).

## CI Ideas
- Build artifacts: Run `npm run build` and publish `build/` to static host (Netlify/Vercel/S3+CloudFront).
- Health checks: `GET /api/health` after deployment and confirm 200.
- Optional: run `npm run analyze` on a runner with source maps to inspect bundle composition.

## Notes
- The build may require increased memory (set `NODE_OPTIONS=--max_old_space_size=12288`) in low-memory CI runners.
- Consider migrating from Create React App (`react-scripts`) to Vite for faster builds and smaller dev dependency surface (recommended long-term).