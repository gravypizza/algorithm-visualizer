// Returns an array of steps: { type: 'compare' | 'swap' | 'sorted', indices: [i, j] }
export function bubbleSort(arr) {
  const a = [...arr]
  const steps = []
  const n = a.length

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1] })
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({ type: 'swap', indices: [j, j + 1], values: [a[j], a[j + 1]] })
      }
    }
    steps.push({ type: 'sorted', indices: [n - i - 1] })
  }
  steps.push({ type: 'sorted', indices: [0] })
  return steps
}
