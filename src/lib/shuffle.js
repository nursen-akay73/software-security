export function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function pickOptions(correct, pool, count = 5) {
  const rest = pool.filter((item) => item !== correct)
  const shuffled = shuffle(rest)
  return shuffle([correct, ...shuffled.slice(0, count - 1)])
}
