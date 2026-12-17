function verify() {
  for (let b of [main, nav, modal])
    for (let [, v] of (b.innerHTML || '').matchAll(/on(?:click|change|input)="([^"]*)"/g))
      new Function(v)
}
for (let n of [30, 7, 84]) {
  setPlan(n, '2027-01-16')
  for (let i = 0; i < n; i++) {
    day(i)
    verify()
    if (minutes(i) > 180) console.log(i, minutes(i))
  }
}
range(7).forEach((i) => {
  go(i)
  verify()
})
for (let s = 0; s < 4; s++) {
  choose(s)
  verify()
  samples(s)
  verify()
  for (let x of bank[s])
    x.opts?.forEach((a, i) => {
      assert.equal(a.length, new Set(a).size, x.q)
      assert.ok(a[abc.indexOf(x.ans[i])])
    })
  console.log(s, bank[s].length)
}
quick()
verify()
finish(true, true)
assert.equal(data.miss.length, 15)
verify()
answers(0)
verify()
for (let f = 0; f < 3; f++) {
  mock(f)
  let ids1 = data.run.parts.flatMap((p) => p.items)
  assert.equal(new Set(ids1).size, 120)
  for (let i = 0; i < 5; i++) {
    let u = data.run
    for (let [j, id] of u.parts[i].items.entries()) {
      move(j)
      get(id).ans.forEach((v, k) => pick(k, v))
      verify()
      assert.ok(complete(id))
    }
    finish(true, true)
  }
  assert.equal(data.history[0].score, 120)
  verify()
  answers(0)
  verify()
}
mock(2)
data.run.end = 1
tick()
assert.equal(data.history[0].items.length, 120)
drill(3)
mark('checked')
move(1)
finish(true, true)
mental()
verify()
finish(true, true)
verify()
configure()
verify()
console.log('pass')
assert.equal(films.length, 36)
assert.equal(new Set(films.map((_, i) => filmURL(i))).size, 36)
for (let t = 0; t < 15; t++) {
  topicFilm(t)
  assert.equal(films[selectedFilm][0], t)
  verify()
}
document.getElementById = (k) => ({ setAttribute() {} })
for (let i = 0; i < films.length; i++) {
  openFilm(i)
  verify()
  assert.ok(main.innerHTML.includes(filmURL(i)))
  assert.ok(main.innerHTML.includes(i < 5 ? '<video' : 'Watch on YouTube'))
  toggleFilm(i)
  assert.ok(watched(i))
  toggleFilm(i)
  let command = related(i).match(/onclick="([^"]+)"/)[1]
  new Function(command)()
  assert.ok(data.run.parts[0].items.every((x) => get(x)))
  data.run = null
}
assert.ok(list(10).includes('Watch before practice'))
assert.ok(study().includes('topicFilm(2)'))
assert.ok(tests().includes('topicFilm(14)'))
console.log('Video topics, players, completion and practice links passed')
globalThis.location = { hash: '#videos' }
loadVideoLink()
assert.equal(page, 7)
globalThis.location.hash = '#lesson-8'
loadVideoLink()
assert.equal(selectedFilm, 7)
