const { JSDOM } = require('jsdom'),
  fs = require('fs'),
  assert = require('assert/strict')
const html = fs.readFileSync('dist/index.html', 'utf8')
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: 'https://local.test/',
  beforeParse(w) {
    w.scrollTo = () => {}
    w.confirm = () => true
    w.HTMLDialogElement.prototype.close = function () {
      this.open = false
    }
    w.HTMLDialogElement.prototype.showModal = function () {
      this.open = true
    }
  },
})
const w = dom.window,
  doc = w.document,
  q = (s) => doc.querySelector(s)
const errors = []
w.addEventListener('error', (e) => errors.push(e.message))
for (const s of [...doc.scripts]) {
  const el = doc.createElement('script')
  el.textContent = fs.readFileSync('dist/' + s.getAttribute('src'), 'utf8')
  doc.body.appendChild(el)
}
const tick = () => new Promise((done) => setTimeout(done, 5))
;(async () => {
  await tick()
  assert.deepEqual(errors, [])
  assert.equal(q('h1').textContent, 'Your dMAT preparation')
  q('[data-lang=de]').click()
  await tick()
  assert.equal(q('h1').textContent, 'Deine dMAT-Vorbereitung')
  for (let n = 0; n < 9; n++) {
    w.go(n)
    await tick()

    assert.ok(
      q('main').textContent.includes(
        [
          'Prüfungstermin',
          'Lernplan für',
          'Übungstests',
          'Lernhilfe',
          'Materialien',
          'Auswertung',
          'Prüfung und Einstellungen',
          'Videolektionen',
          'Deutsch lernen',
        ][n],
      ),
    )
  }
  assert.equal(
    q('nav').textContent,
    'ÜbersichtLernplanDeutsch lernenVideosÜbungstestsLernhilfeMaterialienAuswertungEinstellungen',
  )
  for (let n = 0; n < 30; n++) {
    w.day(n)
    await tick()
    assert.match(q('main').textContent, /Tag [0-9]+/)
  }
  w.go(8)
  q('[data-lang=en]').click()
  await tick()
  assert.equal(q('h1').textContent, 'Learn German')
  q('.gstart button').click()
  q('.courseScreen .row.gap button').click()
  for (let unit = 0; unit < 30; unit++) {
    if (unit) w.startDE(unit)
    let steps = 0
    while (w.eval('!!lex.session') && steps++ < 15) {
      let [id, mode] = w.eval('lex.session.queue[lex.session.pos]')
      if (mode === 2)
        w.eval(
          'wordsDE[' +
            id +
            '].de.split(" ").forEach(word=>tileDE(tokensDE(wordsDE[' +
            id +
            ']).findIndex((v,i)=>v===word&&!lex.session.tiles.includes(i)),false))',
        )
      if (mode === 3) q('#typed').value = w.eval('wordsDE[' + id + '].de')
      w.gradeDE(mode < 2 ? id : undefined)
      assert.ok(q('.answer:not(.bad)'))
      w.advanceDE()
    }
    assert.equal(steps, 12)
    assert.ok(w.eval('lex.learned[' + unit + ']'))
  }
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 4; j++) {
      let [, , good, bad] = w.eval('scenes[' + i + '][' + (j + 2) + ']')
      w.playScene(i, j, bad)
      assert.ok(q('.wrongChoice'))
      w.playScene(i, j, good)
      assert.ok(q('.rightChoice'))
    }
    w.playScene(i, 4)
    assert.ok(w.eval('lex.scenes[' + i + ']'))
  }
  w.startDE(0)
  w.gradeDE(2)
  assert.ok(q('.answer.bad'))
  assert.equal(w.eval('lex.session.queue.length'), 13)
  assert.ok(w.eval('dueGerman().includes(0)'))
  const persisted = JSON.parse(w.localStorage.getItem('desk1'))
  assert.equal(Object.keys(persisted.german.learned).length, 30)
  console.log('360 exercises, error retry, saved progress and six role-plays passed')
  const sounds = []
  w.Audio = class {
    constructor(url) {
      this.url = url
    }
    play() {
      sounds.push(this)
      return Promise.resolve()
    }
    pause() {
      this.paused = true
    }
  }
  for (let i = 0; i < 6; i++) {
    w.basics(i)
    for (const row of doc.querySelectorAll('.basicCheck')) {
      const buttons = [...row.querySelectorAll('button')]
      buttons.find((b) => b.getAttribute('onclick').endsWith(',1)')).click()
      assert(row.querySelector('.wrongDE'))
      buttons.find((b) => b.getAttribute('onclick').endsWith(',0)')).click()
      assert(row.querySelector('.rightDE'))
    }
    assert(w.eval('lex.basics[' + i + ']'))
  }
  w.basics(1)
  q('.wordStrip .textBtn').click()
  assert.equal(sounds.at(-1).url, 'german/words/71.mp3')
  sounds.at(-1).onended()
  await new Promise((done) => setTimeout(done, 710))
  assert.equal(sounds.at(-1).url, 'german/words/387.mp3')
  w.openDE(0)
  q('.hear button:nth-child(2)').click()
  assert.equal(sounds.at(-1).url, 'german/careful/0.mp3')
  q('.wordCards button').click()
  assert(sounds.at(-2).paused)
  assert.equal(sounds.at(-1).url, 'german/words/0.mp3')
  for (let i = 0; i < 5; i++) {
    w.go(2)
    doc.querySelectorAll('.clinic button')[i].click()
    assert(q('.quiz details'))
    assert(!q('.tutor'))
    q('button[onclick*="checked"]').click()
    assert(q('.tutor ol li'))
  }
  w.eval('data.run=null')
  console.log('Beginner feedback, slow and sequential audio controls and guided practice passed')
  w.go(0)
  q('[data-lang=de]').click()
  await tick()
  w.quick()
  await tick()
  assert.ok(q('main').textContent.includes('Aufgabenübersicht'))
  q('.choice').click()
  q('[data-lang=en]').click()
  await tick()
  assert.ok(q('.chosen'))
  assert.equal(w.eval('data.run.pos'), 0)
  assert.equal(errors.length, 0)
  console.log('Language, DE exercises and active quiz passed')
  dom.window.close()
})().catch((e) => {
  console.error(e, errors)
  dom.window.close()
  process.exitCode = 1
})
