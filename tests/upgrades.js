let total = new Set(),
  fingerprints = new Set()
for (let f = 0; f < 10; f++) {
  for (let s = 0; s < 4; s++) {
    let p = formPart(s, f)
    assert.equal(p.items.length, s === 3 ? 60 : 20)
    assert.equal(p.min, s === 3 ? 90 : 25)
    for (let id of p.items) {
      assert.ok(!total.has(id), id)
      total.add(id)
      let x = get(id)
      assert.ok(x.ans.length > 0)
      let fp = x.body + x.q
      assert.ok(!fingerprints.has(fp), id)
      fingerprints.add(fp)
      if (s === 3 && f > 2) {
        assert.equal(x.feedback.length, 4)
        assert.ok(x.body.includes('chartrow'))
      }
      assert.ok(solution(id, []).includes('Solution'))
    }
  }
}
assert.equal(total.size, 1200)
for (let v = 0; v < 7; v++) {
  const k = v + 2,
    unit = 100 * k,
    expected = [
      [k - 1, k + 7, -4, -3, 5],
      [5 * k, 60, 75, 5 * k + 20, (10 * k + 40) * 3],
      [unit * 0.8, Math.round((unit + 100) * 0.4), unit * 5, 500, k * 10],
      [10 * k, 80, 60, 10 * k + 20 - (8 * k + 12), k * 40],
      [10, k * 10, 100, 1200 - unit, 100],
      [20, 150, 50 * k + 100, 50 * k + 230, 10],
      [k * 4, 2 + k * 2, k + 6, 75, k * 2],
      [40 * k + 20, 20 * k + 60, 60, 40, 120 + 20 * k],
      [20 * k + 20, 10 * k + 10, 10 * k + 5, 5, 40 * k + 20],
      [50, 60, 70 * k, 20],
    ]
  expected.forEach((row, f) =>
    row.forEach((ans, j) => {
      let x = get(group(f, v + 5)[j])
      assert.equal(+x.opts[0][abc.indexOf(x.ans[0])], ans, x.q)
    }),
  )
}
console.log('10 mocks validated, 1200 distinct tasks, numerical case checks passed')
assert.ok(tests().includes('Fresh Core practice'))
for (let s = 0; s < 3; s++)
  for (let l = 0; l < 4; l++) {
    fresh(s, l)
    let items = data.run.parts[0].items
    assert.equal(items.length, 10)
    for (let id of items) {
      let x = get(id)
      assert.equal(x.level, l)
      assert.deepEqual(newTask(s, +id.split('-')[1]), x)
      assert.ok(solution(id, x.ans).includes('Correct'))
    }
    data.run = null
  }
saveItem('1-0')
assert.ok(savedItems().includes('1-0'))
saveItem('1-0')
for (let n = 1; n <= 5; n++) {
  let id = '0-1'
  if (n === 1) record(id, false, {})
  record(id, true, { spent: { [id]: 1000 }, flags: {} })
  if (n < 5) assert.equal(data.boxes[id].due, iso(stamp(today()) + [0, 1, 3, 7, 14][n] * 86400000))
  else assert.ok(!data.boxes[id])
}
console.log('Fresh sets, bookmark toggling and spaced review intervals passed')
