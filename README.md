# AlgoVerse 3D

Interactive 3D Data Structures and Algorithms educational platform built with React, Three.js / React Three Fiber, Tailwind CSS, Zustand, Recharts, Node.js, Express, and MongoDB.

## Features
- **87 Interactive Algorithms across 12 DSA Categories**: Arrays & Searching, Sorting, Linked Lists, Stack & Queue, Trees, Graphs, Dynamic Programming, Recursion & Backtracking, Greedy, Strings, Hashing & Bit Manipulation, and Advanced Topics.
- **Event-Driven 3D Visualization Engine**: 8 specialized lazy-loaded 3D renderers (`ArrayRenderer`, `SortingRenderer`, `LinkedListRenderer`, `StackQueueRenderer`, `TreeRenderer`, `GraphRenderer`, `DPGridRenderer`, `RecursionTreeRenderer`) + 2D fallback mode & adaptive DPR.
- **Deterministic Execution Controls**: Play, Pause, Next/Previous step, Restart, Speed (`0.5x–3x`), and timeline scrubbing.
- **Synchronized Code & Explanations**: C++ (default), Java, Python, JavaScript, and Pseudocode with line-by-line highlighting.
- **Interactive Playground & Graph Editor**: Custom arrays, parameter `N`, directed/undirected weighted graph builder.
- **Comparison & Analytics**: Side-by-side sorting benchmark (`/compare`), 7 structured learning paths (`/learning-paths`), JWT auth, bookmarks, streaks, and Recharts dashboard (`/dashboard`).

## Local Development

```bash
# 1. Install dependencies
npm --prefix server install
npm --prefix client install

# 2. Configure environment variables
cp server/.env.example server/.env
cp client/.env.example client/.env

# 3. Seed MongoDB with all 87 algorithms
npm run seed

# 4. Start backend (port 5000) and frontend (port 5173)
npm run dev:server
npm run dev:client
```

## Testing & Production Build

```bash
npm run test:server
npm run test:client
npm run build:client
```

## Docker Deployment

```bash
docker compose up --build -d
```
Then open `http://localhost:8080`.
