# Job Tracker

A small app for keeping track of job applications: where you applied, for what role, and where each one stands.

## Features
- Register and log in
- Add, edit and delete applications, with the date applied
- Mark each as Applied, Interview, Offer or Rejected
- Search by company or role, and filter by status
- Each user sees only their own applications

## Tech stack
MongoDB, Express, React (Vite), Node.js, JWT and bcrypt.

## Architecture
React sends a request with the login token. Express checks it, then reads or writes only that user's records in MongoDB.

- `client/src`: screens and API helper
- `server/src`: startup, routes and database models
- `server/test`: API test

## Setup
You need Node 20.6+ and a MongoDB database (local or Atlas).
```
git clone https://github.com/Raj007009/Job-Tracker.git
cd Job-Tracker/server
npm install
cp .env.example .env
```
Fill in `.env`, then run `npm run dev`. In a second terminal, from the `Job-Tracker` folder:
```
cd client
npm install
npm run dev
```
Run the test with `npm test` inside `server`.

## Screenshots
![Login](screenshots/login.png)
![Job list](screenshots/jobs.png)
![Editing](screenshots/edit.png)

## Known limitations
- The login token is stored in localStorage
- No login rate limiting or pagination
- The automated test covers only rejected requests

## AI assistance
Claude generated the starter code, reviewed it, guided setup and drafted this README. I used Code0 (CodeZero with GitHub Copilot) for the tasks below and ran the project locally.

## Code0 experience
| Task | How Code0 helped | What was verified | Outcome |
|---|---|---|---|
| API error handling | Added ID validation, a duplicate-email response and a JSON 404 | I read the diff and ran `npm test` (passed) | Clearer error responses |
| Edit form on failed save | Closes the form only when saving succeeds | Build passed (reported by Code0); not manually tested | Change added |
| Loading state | Added a loading message for the first fetch | Build passed (reported by Code0); not manually tested | Change added |

![Code0 in use](screenshots/code0.png)