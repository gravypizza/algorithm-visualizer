export function dfs(grid, start, end) {
  const rows = grid.length, cols = grid[0].length
  const visited = new Set()
  const visitedInOrder = []
  const prev = {}
  const stack = [start]

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  while (stack.length) {
    const node = stack.pop()
    const key = `${node.row},${node.col}`
    if (visited.has(key)) continue
    visited.add(key)
    visitedInOrder.push(node)
    if (node.row === end.row && node.col === end.col) break

    for (const [dr, dc] of dirs) {
      const r = node.row + dr, c = node.col + dc
      if (r < 0 || c < 0 || r >= rows || c >= cols) continue
      const nk = `${r},${c}`
      if (visited.has(nk) || grid[r][c].isWall) continue
      if (!(nk in prev)) prev[nk] = node
      stack.push({ row: r, col: c })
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
