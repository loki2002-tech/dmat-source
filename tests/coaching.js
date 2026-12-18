{
  const fs = require('node:fs')
  for (const s of [1, 3]) {
    const all = bank[s].map((_, i) => s + '-' + i).concat(s === 1 ? reserved[1] : [])
    for (const id of all) {
      const w = walkFor(id),
        x = get(id)
      if (s === 1) assert.equal(mismatch(x, x.ans), '', id)
      assert.equal(w.length, 4, id)
      assert.ok(w.every(Boolean), id)
      assert.match(w[1], /numberPath|tuBars|route|tuParts/, id)
      for (const a of [[], x.ans, [s === 1 ? '19' : 'D']]) {
        const html = solution(id, a)
        assert.doesNotMatch(html, /NaN|undefined|Infinity|\[object Object\]/, id)
        assert.ok(html.includes('How to solve it'), id)
      }
    }
    console.log(all.length + ' explanations checked for ' + names[s])
  }
  assert.equal(guidedSets.flatMap((v) => v[2]).length, 36)
  assert(mismatch(get('1-60'), ['3', '2']).includes('3 + 2 ≠ 4'))
  for (let i = 0; i < 700; i++) assert.doesNotMatch(solution('4-' + i, []), /NaN|undefined/)
  const keys = [
    '70',
    '1/3',
    '75',
    '50%',
    'Morning learners had a higher pass rate.',
    '42',
    '120',
    '121',
    '12',
    '140',
    '80',
    '1800',
    '1440',
    '360',
    '8',
    '22.5',
    '2000',
  ]
  bank[3].slice(901).forEach((x, i) => assert.equal(x.opts[0][abc.indexOf(x.ans[0])], keys[i]))
  assert.equal(Object.keys(glossaryDE).length, 424)
  for (const [n, meaning] of Object.values(glossaryDE)) {
    assert(meaning)
    assert(fs.statSync('dist/german/words/' + n + '.mp3').size > 1000)
  }
  for (const w of wordsDE) {
    assert(fs.statSync('dist/german/careful/' + w.id + '.mp3').size > 1000)
    assert(!wordStrip(w.de).includes('undefined'))
  }
  for (const unit of basicUnits)
    for (const [phrase] of unit[3]) assert(!wordStrip(phrase).includes('undefined'))
  console.log('Audio and gloss coverage checked across all lessons')
}
