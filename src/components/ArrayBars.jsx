export default function ArrayBars({ array, compareIndices, sortedIndices }) {
  const max = Math.max(...array, 1)

  return (
    <div className="stage">
      {array.map((value, idx) => {
        const isCompare = compareIndices.includes(idx)
        const isSorted = sortedIndices.has(idx)
        return (
          <div
            key={idx}
            className={`bar ${isCompare ? 'compare' : ''} ${isSorted ? 'sorted' : ''}`}
            style={{ height: `${(value / max) * 100}%` }}
            title={value}
          />
        )
      })}
    </div>
  )
}
