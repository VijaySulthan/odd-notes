function trace(start) {
  const steps = []
  let value = start
  while (value !== '6174' && value !== '0000') {
    const digits = [...value].sort()
    const low = digits.join('')
    const high = digits.reverse().join('')
    value = String(high - low).padStart(4, '0')
    steps.push({ high, low, value })
  }
  return { steps, value }
}
if (typeof module !== 'undefined') module.exports = trace
