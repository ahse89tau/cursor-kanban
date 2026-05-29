# Kanban Project Manager

A single-board Kanban web app built with Next.js.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

## Features

- One board with five renamable columns
- Cards with title and details
- Drag and drop between columns
- Add and delete cards
- In-memory state with seed data on load
