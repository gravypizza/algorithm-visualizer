// Returns steps of type 'compare' and 'swap'
export function quickSort(arr) {
  const a = [...arr]
  const steps = []

  function partition(lo, hi) {
    const pivot = a[hi]
    let i = lo - 1
    for (let j = lo; j < hi; j++) {
      steps.push({ type: 'compare', indices: [j, hi] })
      if (a[j] < pivot) {
        i++
        ;[a[i], a[j]] = [a[j], a[i]]
        steps.push({ type: 'swap', indices: [i, j], values: [a[i], a[j]] })
      }
    }
    ;[a[i + 1], a[hi]] = [a[hi], a[i + 1]]
    steps.push({ type: 'swap', indices: [i + 1, hi], values: [a[i + 1], a[hi]] })
    return i + 1
  }

  function sort(lo, hi) {
    if (lo < hi) {
      const p = partition(lo, hi)
      steps.push({ type: 'sorted', indices: [p] })
      sort(lo, p - 1)
      sort(p + 1, hi)
    } else if (lo === hi) {
      steps.push({ type: 'sorted', indices: [lo] })
    }
  }

  sort(0, a.length - 1)
  return steps
}
