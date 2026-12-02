# Universal Viewer

A Vite + React + TypeScript application (built with GitHub Spark) for viewing
and playing common media formats. It combines a media player with playlist
management and a light/dark theme toggle.

## Features

- Play audio and video files (MP4, WebM, OGG, MP3, WAV, M4A, and more)
- Playlist with previous/next navigation and track removal
- Seek bar, volume control, mute toggle, and time display
- Light and dark themes with persisted preference
- Drag-and-drop / file picker support for adding media

## Getting started

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The dev server runs on the port configured by Vite (default 5173).

## Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - type-check (`tsc -b`) and build for production
- `npm run lint` - run ESLint
- `npm run preview` - preview the production build

## Project structure

```
src/
  App.tsx            # Main application
  components/        # UI components (shadcn/ui + feature components)
  hooks/             # Custom React hooks
  lib/               # Utilities and type definitions
  styles/            # Global styles and theme
```

## License

MIT - see [LICENSE](./LICENSE).
