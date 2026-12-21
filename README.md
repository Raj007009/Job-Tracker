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

![Job list](screenshots/Dashboard.png)

![Editing](screenshots/EditJob.png)

![Filtering](screenshots/FilterCheck.png)

![Code0 error handling](screenshots/Code0Test1.png)

![Code0 second task](screenshots/Code0test2.png)

## Known limitations
- The login token is stored in localStorage
- No login rate limiting or pagination
- The automated test covers only rejected requests

## AI assistance
The starter code and this README were drafted with Claude. I used Code0 (CodeZero with GitHub Copilot) for the tasks below. I set up the project and tested its main features locally.

## Code0 experience
| Task | How Code0 helped | What was verified | Outcome |
|---|---|---|---|
| API error handling | Added ID validation, a duplicate-email response and a JSON 404 | I read the diff and ran `npm test` (passed) | Clearer error responses |
| Edit form on failed save | Closes the form only when saving succeeds | I stopped the server and clicked Save, then restarted it and saved again | Edits are kept when saving fails |
| Loading state | Added a loading message for the first fetch | I tested the loading message in the browser | Loading message shows before the list |