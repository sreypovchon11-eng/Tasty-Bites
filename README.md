# Tasty Bites

## Run locally

Set `ADMIN_USERNAME` and `ADMIN_PASSWORD`, then start the Node server with `npm start`. The server stores orders in `orders.json` by default; set `ORDERS_FILE` to choose another location. Open the site through the server at `http://localhost:3000` (not as a `file://` page).

## Render deployment

The Render service uses a persistent disk at `/var/data` for shared orders. The disk requires a paid Render web-service plan. Set the `ADMIN_PASSWORD` environment variable in Render before deploying; the admin username is `admin`. Orders are read from and written to the server disk, and the admin pages require a server-validated sign-in.

## Frontend layout

The storefront and admin UI are in `frontend/`; their page modules, shared services, state, utilities, and styles are under `frontend/src/`. Firebase files are configuration placeholders only. The current backend provides order endpoints; the other domain service modules are scaffolding until matching server APIs are added.
