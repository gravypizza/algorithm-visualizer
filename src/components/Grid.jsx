export default function Grid({ grid, start, end, visited, path, onCellMouseDown, onCellMouseEnter }) {
  const cols = grid[0].length

  const isIn = (list, r, c) => list.some((n) => n.row === r && n.col === c)

  return (
    <div className="grid-wrap">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, 26px)` }}>
        {grid.map((row) =>
          row.map((cell) => {
            const isStart = start.row === cell.row && start.col === cell.col
            const isEnd = end.row === cell.row && end.col === cell.col
            const isVisited = !isStart && !isEnd && isIn(visited, cell.row, cell.col)
            const isPath = !isStart && !isEnd && isIn(path, cell.row, cell.col)

            let cls = 'cell'
            if (cell.isWall) cls += ' wall'
            if (isStart) cls += ' start'
            if (isEnd) cls += ' end'
            if (isVisited) cls += ' visited'
            if (isPath) cls += ' path'

            return (
              <div
                key={`${cell.row}-${cell.col}`}
                className={cls}
                onMouseDown={() => onCellMouseDown(cell.row, cell.col)}
                onMouseEnter={() => onCellMouseEnter(cell.row, cell.col)}
              />
            )
          })
        )}
      </div>
    </div>
  )
}
