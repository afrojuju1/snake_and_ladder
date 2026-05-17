# Snake and Ladder

A browser-based 3D Snakes and Ladders MVP built with Vite, React, TypeScript, Three.js, React Three Fiber, Drei, and Zustand.

## Run

```bash
npm install
npm run dev
```

The app runs locally through Vite, usually at `http://127.0.0.1:5173/`.

## Build

```bash
npm run build
```

## Gameplay

- 2-4 local pass-and-play players.
- 10x10 serpentine board with cells `1-100`.
- Exact roll is required to win.
- Overshooting `100` leaves the player in place and passes the turn.
- Snakes and ladders resolve once after landing; there are no chain reactions.
- Dice results are deterministic game state, with animation only used for presentation.

## Validation

This project intentionally uses live browser validation only. Do not add automated tests, test folders, e2e suites, or test scripts unless that rule is explicitly changed.
