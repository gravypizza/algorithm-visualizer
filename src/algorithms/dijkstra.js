export function dijkstra(grid, start, end) {
  const rows = grid.length, cols = grid[0].length
  const dist = {}
  const prev = {}
  const visited = new Set()
  const visitedInOrder = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dist[`${r},${c}`] = Infinity
    }
  }
  dist[`${start.row},${start.col}`] = 0

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  while (true) {
    // pick unvisited node with smallest distance (simple O(n^2), fine for a visualizer grid)
    let curr = null, best = Infinity
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = `${r},${c}`
        if (!visited.has(key) && dist[key] < best && !grid[r][c].isWall) {
          best = dist[key]
          curr = { row: r, col: c }
        }
      }
    }
    if (!curr || best === Infinity) break

    const key = `${curr.row},${curr.col}`
    visited.add(key)
    visitedInOrder.push(curr)
    if (curr.row === end.row && curr.col === end.col) break

    for (const [dr, dc] of dirs) {
      const r = curr.row + dr, c = curr.col + dc
      if (r < 0 || c < 0 || r >= rows || c >= cols) continue
      if (grid[r][c].isWall) continue
      const nk = `${r},${c}`
      const alt = dist[key] + 1
      if (alt < dist[nk]) {
        dist[nk] = alt
        prev[nk] = curr
      }
    }
  }

  return { visitedInOrder, path: buildPath(prev, start, end) }
}

function buildPath(prev, start, end) {
  const path = []
  let cursor = end
  if (!(`${end.row},${end.col}` in prev) && !(start.row === end.row && start.col === end.col)) return path
  while (cursor && !(cursor.row === start.row && cursor.col === start.col)) {
    path.unshift(cursor)
    cursor = prev[`${cursor.row},${cursor.col}`]
  }
  if (cursor) path.unshift(cursor)
  return path
}
