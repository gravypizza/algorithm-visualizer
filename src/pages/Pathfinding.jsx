import { useState, useRef, useCallback } from 'react'
import Grid from '../components/Grid.jsx'
import { bfs } from '../algorithms/bfs.js'
import { dfs } from '../algorithms/dfs.js'
import { dijkstra } from '../algorithms/dijkstra.js'

const ALGOS = { bfs, dfs, dijkstra }
const ROWS = 18
const COLS = 36
const START = { row: 9, col: 5 }
const END = { row: 9, col: 30 }

function buildGrid() {
  const grid = []
  for (let r = 0; r < ROWS; r++) {
    const row = []
    for (let c = 0; c < COLS; c++) {
      row.push({ row: r, col: c, isWall: false })
    }
    grid.push(row)
  }
  return grid
}

export default function Pathfinding() {
  const [grid, setGrid] = useState(buildGrid)
  const [algorithm, setAlgorithm] = useState('bfs')
  const [visited, setVisited] = useState([])
  const [path, setPath] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(70)
  const mouseDown = useRef(false)
  const drawMode = useRef('wall')
  const timeoutsRef = useRef([])

  const toggleWall = (r, c, forcedMode) => {
    if ((r === START.row && c === START.col) || (r === END.row && c === END.col)) return
    setGrid((prev) => {
      const next = prev.map((row) => row.slice())
      const cell = next[r][c]
      next[r][c] = { ...cell, isWall: forcedMode ?? !cell.isWall }
      return next
    })
  }

  const onCellMouseDown = (r, c) => {
    mouseDown.current = true
    const willBeWall = !grid[r][c].isWall
    drawMode.current = willBeWall
    toggleWall(r, c, willBeWall)
  }
  const onCellMouseEnter = (r, c) => {
    if (mouseDown.current) toggleWall(r, c, drawMode.current)
  }
  const stopDrawing = useCallback(() => { mouseDown.current = false }, [])

  const clearWalls = () => setGrid(buildGrid())
  const clearPath = () => { setVisited([]); setPath([]) }

  const run = () => {
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    clearPath()
    setIsRunning(true)

    const { visitedInOrder, path: shortestPath } = ALGOS[algorithm](grid, START, END)
    const delay = Math.max(101 - speed, 2)

    visitedInOrder.forEach((node, i) => {
      const t = setTimeout(() => {
        setVisited((prev) => [...prev, node])
      }, i * delay)
      timeoutsRef.current.push(t)
    })

    const pathStart = visitedInOrder.length * delay
    shortestPath.forEach((node, i) => {
      const t = setTimeout(() => {
        setPath((prev) => [...prev, node])
      }, pathStart + i * delay * 2)
      timeoutsRef.current.push(t)
    })

    const doneT = setTimeout(() => setIsRunning(false), pathStart + shortestPath.length * delay * 2 + 50)
    timeoutsRef.current.push(doneT)
  }

  return (
    <div className="page" onMouseUp={stopDrawing} onMouseLeave={stopDrawing}>
      <h1>Pathfinding Visualizer</h1>
      <div className="controls">
        <div className="control-group">
          <label>Algorithm</label>
          <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} disabled={isRunning}>
            <option value="bfs">Breadth-First Search</option>
            <option value="dfs">Depth-First Search</option>
            <option value="dijkstra">Dijkstra</option>
          </select>
        </div>
        <div className="control-group">
          <label>Speed</label>
          <input type="range" min="1" max="100" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
        </div>
        <button onClick={clearWalls} disabled={isRunning}>Clear Walls</button>
        <button onClick={clearPath} disabled={isRunning}>Clear Path</button>
        <button className="primary" onClick={run} disabled={isRunning}>
          {isRunning ? 'Running…' : 'Visualize'}
        </button>
      </div>

      <Grid
        grid={grid} start={START} end={END} visited={visited} path={path}
        onCellMouseDown={onCellMouseDown} onCellMouseEnter={onCellMouseEnter}
      />

      <div className="legend">
        <span><span className="dot" style={{ background: 'var(--accent)' }} />start</span>
        <span><span className="dot" style={{ background: 'var(--path)' }} />end</span>
        <span><span className="dot" style={{ background: 'rgba(94,234,223,0.35)' }} />visited</span>
        <span><span className="dot" style={{ background: 'var(--visit)' }} />shortest path</span>
        <span><span className="dot" style={{ background: '#2a3140' }} />wall</span>
      </div>
      <p className="footer-note">Click and drag on the grid to draw or erase walls.</p>
    </div>
  )
}
