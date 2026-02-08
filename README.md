# Knightfall March

A portrait, offline, single-player turn-based mobile game built with **React Native + Expo (TypeScript)** using the Commitment Dice mechanic.

## How to Run

```bash
npm install
npm run start
```

Expo will prompt you to open the app in an emulator or on a device.

## Project Structure

- `App.tsx`: App entry point, navigation, and meta progression wiring.
- `src/game/`: Pure game logic (state, RNG, threats, and rules).
- `src/screens/`: UI screens (Home, Run, Camp, Upgrades, How to Play, Run End).
- `src/state/`: AsyncStorage persistence and React contexts.
- `src/components/`: Small reusable UI components.

## Balance & Content Tuning

Threat data lives in `src/game/threats.ts`. You can adjust difficulties, descriptions, and failure effects there.

Run generation lives in `src/game/generation.ts`. You can tweak weighted difficulty bands and selection rules in that file.

## Save Data

The game persists:
- Lifetime Renown
- Purchased upgrades
- Last run summary (optional)

All data is stored locally via AsyncStorage.
