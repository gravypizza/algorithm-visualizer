// Returns steps of type 'compare' and 'overwrite' (sets a value at an index)
export function mergeSort(arr) {
  const a = [...arr]
  const steps = []

  function merge(lo, mid, hi) {
    const left = a.slice(lo, mid + 1)
    const right = a.slice(mid + 1, hi + 1)
    let i = 0, j = 0, k = lo

    while (i < left.length && j < right.length) {
      steps.push({ type: 'compare', indices: [lo + i, mid + 1 + j] })
      if (left[i] <= right[j]) {
        a[k] = left[i]
        i++
      } else {
        a[k] = right[j]
        j++
      }
      steps.push({ type: 'overwrite', indices: [k], values: [a[k]] })
      k++
    }
    while (i < left.length) {
      a[k] = left[i]
      steps.push({ type: 'overwrite', indices: [k], values: [a[k]] })
      i++; k++
    }
    while (j < right.length) {
      a[k] = right[j]
      steps.push({ type: 'overwrite', indices: [k], values: [a[k]] })
      j++; k++
    }
  }

  function sort(lo, hi) {
    if (lo >= hi) return
    const mid = Math.floor((lo + hi) / 2)
    sort(lo, mid)
    sort(mid + 1, hi)
    merge(lo, mid, hi)
  }

  sort(0, a.length - 1)
  steps.push({ type: 'sorted', indices: a.map((_, idx) => idx) })
  return steps
}
