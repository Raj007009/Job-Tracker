# Job tracker
Track job applications and their status. Each user sees only their own records.

## Features
Register and log in, add, edit and delete applications, record the date applied, change status, search, and filter with counts.

## Tech stack and architecture
React (Vite) → REST API (Express) → MongoDB (Mongoose). Passwords are hashed with bcrypt; requests use a JWT.

    client/src   main.jsx (session), Login.jsx, Jobs.jsx, api.js (fetch wrapper)
    server/src   index.js (startup), app.js (routes, auth, errors), models.js
    server/test  API tests for rejected requests

Request flow: component → api.js adds the JWT → auth middleware → route → Mongoose query scoped to the owner → JSON.

| Method | Route | Purpose |
|---|---|---|
| POST | /api/register, /api/login | Get a token |
| GET, POST | /api/jobs | List, create |
| PATCH, DELETE | /api/jobs/:id | Update, delete |

## Setup
Needs Node 20.6+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # edit .env
    npm run dev
    # second terminal
    cd client && npm install && npm run dev

Tests: `cd server && npm test`

## Limitations
The token is kept in localStorage (exposed if the site has an XSS flaw). No rate limiting or pagination.

## Screenshots
TODO

## Code0 experience
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| TODO | | | |
| TODO | | | |
| TODO | | | |
