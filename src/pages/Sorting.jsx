import { useState, useRef, useCallback } from 'react'
import ArrayBars from '../components/ArrayBars.jsx'
import Controls from '../components/Controls.jsx'
import { bubbleSort } from '../algorithms/bubbleSort.js'
import { mergeSort } from '../algorithms/mergeSort.js'
import { quickSort } from '../algorithms/quickSort.js'

const ALGOS = { bubble: bubbleSort, merge: mergeSort, quick: quickSort }

function randomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 300) + 10)
}

export default function Sorting() {
  const [size, setSize] = useState(50)
  const [speed, setSpeed] = useState(60)
  const [algorithm, setAlgorithm] = useState('bubble')
  const [array, setArray] = useState(() => randomArray(50))
  const [compareIndices, setCompareIndices] = useState([])
  const [sortedIndices, setSortedIndices] = useState(new Set())
  const [isRunning, setIsRunning] = useState(false)
  const timeoutRef = useRef(null)

  const generate = useCallback(() => {
    setArray(randomArray(size))
    setSortedIndices(new Set())
    setCompareIndices([])
  }, [size])

  const handleSizeChange = (n) => {
    setSize(n)
    setArray(randomArray(n))
    setSortedIndices(new Set())
  }

  const start = () => {
    const steps = ALGOS[algorithm](array)
    setIsRunning(true)
    setSortedIndices(new Set())
    const workingArray = [...array]

    let i = 0
    const delay = 110 - speed // higher speed = shorter delay

    const playStep = () => {
      if (i >= steps.length) {
        setIsRunning(false)
        setCompareIndices([])
        return
      }
      const step = steps[i]

      if (step.type === 'compare') {
        setCompareIndices(step.indices)
      } else if (step.type === 'swap' || step.type === 'overwrite') {
        step.indices.forEach((idx, k) => {
          workingArray[idx] = step.values[k]
        })
        setArray([...workingArray])
        setCompareIndices(step.indices)
      } else if (step.type === 'sorted') {
        setSortedIndices((prev) => new Set([...prev, ...step.indices]))
      }

      i++
      timeoutRef.current = setTimeout(playStep, Math.max(delay, 2))
    }

    playStep()
  }

  return (
    <div className="page">
      <h1>Sorting Visualizer</h1>
      <Controls
        algorithm={algorithm} setAlgorithm={setAlgorithm}
        size={size} setSize={handleSizeChange}
        speed={speed} setSpeed={setSpeed}
        onGenerate={generate} onStart={start} isRunning={isRunning}
      />
      <ArrayBars array={array} compareIndices={compareIndices} sortedIndices={sortedIndices} />
      <div className="legend">
        <span><span className="dot" style={{ background: 'var(--accent)' }} />comparing</span>
        <span><span className="dot" style={{ background: 'var(--visit)' }} />sorted</span>
        <span><span className="dot" style={{ background: 'var(--muted)' }} />unsorted</span>
      </div>
    </div>
  )
}
