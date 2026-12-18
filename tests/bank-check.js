for (let x of bank[1].concat(reserved[1].map(get))) {
  let eq = x.body
    .replace(/<br>/g, ';')
    .replace(/<[^>]+>/g, '')
    .replaceAll('×', '*')
    .replaceAll('−', '-')
    .replaceAll('÷', '/')
    .split(';')
    .map((q) => ({
      last: Math.max(...q.match(/[A-E]/g).map((a) => abc.indexOf(a))),
      ok: new Function(...abc, 'return ' + q.replace('=', '===')),
    }))
  let count = 0
  function search(v) {
    if (v.length === x.ans.length) {
      assert.deepEqual(v.map(String), x.ans)
      count++
      return
    }
    for (let n = 1; n <= 20; n++) {
      let a = [...v, n]
      if (eq.every((o) => o.last !== v.length || o.ok(...a))) search(a)
    }
  }
  search([])
  assert.equal(count, 1)
}
console.log(bank[1].length + reserved[1].length, 'unique equation solutions')
for (let x of bank[2].concat(reserved[2].map(get))) {
  let g = [...x.body.matchAll(/<b[^>]*>(.*?)<\/b>/g)].map((m) => m[1]),
    k = g.indexOf('?')
  function valid() {
    let best = 6,
      idx = -1,
      left
    for (let i = 0; i < 25; i++)
      if (!g[i]) {
        let vals = [...abc].filter(
          (a) =>
            !g.some((b, j) => b === a && (i % 5 === j % 5 || Math.floor(i / 5) === Math.floor(j / 5))),
        )
        if (!vals.length) return false
        if (vals.length < best) {
          best = vals.length
          idx = i
          left = vals
        }
      }
    if (idx === -1) return true
    for (let v of left) {
      g[idx] = v
      let ok = valid()
      g[idx] = ''
      if (ok) return true
    }
    return false
  }
  for (let v of abc) {
    g[k] = v
    let hit = g.some(
      (a, j) => j !== k && a === v && (k % 5 === j % 5 || Math.floor(k / 5) === Math.floor(j / 5)),
    )
    assert.equal(!hit && valid(), v === x.ans[0])
  }
}
console.log('520 forced Latin targets')
for (let x of bank[0].slice(60).concat(reserved[0].map(get))) {
  let parse = (s) =>
    [...s.matchAll(/translate\(([\d.]+) ([\d.]+)\) rotate\((\d+)\)/g)].map((m) => [
      (m[1] - 12.5) / 25,
      (m[2] - 12.5) / 25,
      +m[3] / 90,
    ])
  let frames = [...x.body.matchAll(/<svg.*?<\/svg>/g)]
    .map((m) => m[0])
    .concat(x.opts.map((a, i) => a[abc.indexOf(x.ans[i])]))
  for (let f of frames.concat(...x.opts)) {
    let a = parse(f)
    assert.equal(a.length, x.level + 1)
    assert.equal(new Set(a.map((v) => v[0] + 4 * v[1])).size, a.length)
    assert.ok(a.every((v) => v[0] >= 0 && v[0] < 4 && v[1] >= 0 && v[1] < 4))
  }
  let a = frames.map(parse)
  for (let i = 2; i < 6; i++)
    for (let j = 0; j < a[0].length; j++)
      assert.equal((a[i][j][2] - 2 * a[i - 1][j][2] + a[i - 2][j][2] + 8) % 4, 0)
}
console.log('new figure bounds, overlaps and rotations checked')
for (let v = 0; v < 5; v++) {
  let k = v + 2,
    values = [
      [2, 30, k + 4, 2 * k + 9, null, 5],
      [100, 40 + 10 * v, 120 - 20 * v, 88 + 2 * v],
      [20 * k, '0.5', 5 * k, 10 * k, 2],
      [20 * k, 10 * k + 10, 40 * k + 40, 5 * k + 5],
      [1000 * k, 900 * k, 25, '1.25', 900 * k - 100],
      [20, 100 * k + 20, 100 * k + 60, 30],
      [8 * 2 ** v, 2 * 2 ** v, 3 + v, 8 * 2 ** v + 4 * (3 + v)],
      [10 * k, 60 * k, 20 * k, 10 * k + 10, 60],
      [150, 25, 40, 40 + 5 * v],
      [300],
    ]
  values.forEach((line, f) =>
    line.forEach((a, j) => {
      if (a === null) return
      let x = get(group(f, v)[j])
      assert.equal(x.opts[0][abc.indexOf(x.ans[0])], String(a), x.q)
    }),
  )
}
console.log('new numerical cases checked')
