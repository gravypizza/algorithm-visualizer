# Algorithm Visualizer

An interactive React app for visualizing how classic sorting and pathfinding
algorithms actually work, step by step.

**🔗 Live demo:** https://gravypizza.github.io/algorithm-visualizer/

## Features

**Sorting**
- Bubble Sort
- Merge Sort
- Quick Sort
- Adjustable array size and animation speed
- Bars highlight comparisons and mark completed positions live

**Pathfinding**
- Breadth-First Search (BFS)
- Depth-First Search (DFS)
- Dijkstra's Algorithm
- Click and drag on the grid to draw walls
- Watch visited cells and the final shortest path animate in

## Tech Stack

- React 18
- React Router
- Vite


## How it works

Each algorithm (in `client/src/algorithms/`) runs normally, but instead of
mutating the UI directly, it records every step — a comparison, a swap, a
visited node — into a plain array. The page components then replay that
array with `setTimeout`, which is what creates the animation. This keeps the
algorithm logic completely separate from the rendering logic.

## Deploying your own copy

This repo deploys to GitHub Pages via `gh-pages`:


## License

MIT — free to use, modify, and learn from.
