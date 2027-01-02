# Frontend

The storefront and administrator pages are plain JavaScript ES modules served by the root Node server. Start the server from the repository root with `npm start`; do not open `index.html` directly as a file.

The Firebase config and `.env.example` are placeholders. Firebase is not connected; current order persistence uses the existing `/api/orders` server API. Additional domain service files are client-side integration scaffolds; their server endpoints are not implemented yet.
