export default function Controls({
  algorithm, setAlgorithm,
  size, setSize,
  speed, setSpeed,
  onGenerate, onStart, isRunning
}) {
  return (
    <div className="controls">
      <div className="control-group">
        <label>Algorithm</label>
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} disabled={isRunning}>
          <option value="bubble">Bubble Sort</option>
          <option value="merge">Merge Sort</option>
          <option value="quick">Quick Sort</option>
        </select>
      </div>

      <div className="control-group">
        <label>Array Size: {size}</label>
        <input
          type="range" min="10" max="120" value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          disabled={isRunning}
        />
      </div>

      <div className="control-group">
        <label>Speed</label>
        <input
          type="range" min="1" max="100" value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </div>

      <button onClick={onGenerate} disabled={isRunning}>New Array</button>
      <button className="primary" onClick={onStart} disabled={isRunning}>
        {isRunning ? 'Sorting…' : 'Start'}
      </button>
    </div>
  )
}
