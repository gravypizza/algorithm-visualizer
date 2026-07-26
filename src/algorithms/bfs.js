// grid: 2D array of { row, col, isWall }. Returns { visitedInOrder, path }
export function bfs(grid, start, end) {
  const rows = grid.length, cols = grid[0].length
  const visited = new Set()
  const visitedInOrder = []
  const prev = {}
  const queue = [start]
  visited.add(`${start.row},${start.col}`)

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  while (queue.length) {
    const node = queue.shift()
    visitedInOrder.push(node)
    if (node.row === end.row && node.col === end.col) break

    for (const [dr, dc] of dirs) {
      const r = node.row + dr, c = node.col + dc
      if (r < 0 || c < 0 || r >= rows || c >= cols) continue
      const key = `${r},${c}`
      if (visited.has(key) || grid[r][c].isWall) continue
      visited.add(key)
      prev[key] = node
      queue.push({ row: r, col: c })
    }
  }

  return { visitedInOrder, path: buildPath(prev, start, end) }
}

function buildPath(prev, start, end) {
  const path = []
  let curr = `${end.row},${end.col}`
  let node = prev[curr] ? end : null
  if (!node && !(start.row === end.row && start.col === end.col)) return path
  let cursor = end
  while (cursor && !(cursor.row === start.row && cursor.col === start.col)) {
    path.unshift(cursor)
    cursor = prev[`${cursor.row},${cursor.col}`]
  }
  if (cursor) path.unshift(cursor)
  return path
}
