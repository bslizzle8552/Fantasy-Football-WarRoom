# Fantasy Football WarRoom

Initial MVP framework for a three-screen fantasy football draft room.

## Stack

- React
- Vite
- Tailwind CSS
- Node backend placeholder
- Mock fantasy football draft data

## Screens

- 43-inch Main Draft Command board
- 22-inch War Room Decision Engine
- 20-inch League Intelligence screen
- Draft board
- Recent picks
- Best available players
- Position scarcity
- Recommendation placeholder

## Run

Install dependencies:

```bash
npm.cmd install
```

If Windows blocks npm from writing to the default cache, use a project-local cache:

```bash
npm.cmd install --cache .\.npm-cache
```

Start the React app:

```bash
npm.cmd run dev
```

Start the backend placeholder in another terminal:

```bash
npm.cmd run api
```

Frontend default URL:

```text
http://127.0.0.1:5173
```

Backend placeholder endpoints:

```text
http://127.0.0.1:4000/health
http://127.0.0.1:4000/api/draft
```

## Project Structure

```text
src/
  components/
  data/
  App.jsx
  main.jsx
  styles.css
server/
  index.js
```
