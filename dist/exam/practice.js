const setIds = (s, l, n, seed = 0) =>
  mix(range(50), rng(109 + s * 431 + l * 718 + seed * 1597))
    .slice(0, n)
    .map((i) => s + '-' + (60 + l * 80 + i))
const group = (f, v) => range(6).map((i) => '3-' + (180 + 60 * v + 6 * f + i))
function timed(s, l, n, seed) {
  start(names[s] + ' · ' + tiers[l], [part(setIds(s, l, n, seed), n * 1.25)])
}
function coreRun(n, l, seed) {
  start(
    'Core · ' + tiers[l],
    range(3).map((s) => part(setIds(s, l, n, seed), n * 1.25)),
  )
}
function caseSet(f, v, learn = false) {
  start(fields[f] + ' · Case ' + (v + 1), [part(group(f, v), learn ? 0 : 9)])
}
function quick() {
  start('Diagnostic', [
    part(
      [...range(3).flatMap((s) => [0, 1, 2].map((l) => setIds(s, l, 1, 17)[0])), ...group(1, 0)],
      20.25,
    ),
  ])
}
function mini(s, n) {
  start(names[s] + (n === 3 ? ' · Examples' : ' · Quiz'), [
    part(
      s === 3 ? ids(3, 0).slice(0, n) : setIds(s, 0, n, 15),
      n === 3 ? 0 : n * (s === 3 ? 1.5 : 1.25),
    ),
  ])
}
function formPart(s, f) {
  if (f >= 3)
    return s === 3
      ? part(
          range(10).flatMap((j) => group(j, f + 2)),
          90,
        )
      : part(reserved[s].slice((f - 3) * 20, (f - 2) * 20), 25)
  if (s === 3)
    return part(
      range(10).flatMap((j) => group(j, (f + 1) % 5)),
      90,
    )
  return part(
    range(20).map((i) => {
      let l = f === 0 ? Math.floor(i / 8) : f === 1 ? 1 + Math.floor(i / 10) : 2 + Math.floor(i / 10)
      return s + '-' + (60 + l * 80 + 50 + 10 * f + (i % 10))
    }),
    25,
  )
}
function mock(f) {
  start('Mock ' + formLetters[f], [
    ...range(3).map((s) => formPart(s, f)),
    part([], 30),
    formPart(3, f),
  ])
}
function section(s, f) {
  start(names[s] + ' ' + formLetters[f], [formPart(s, f)])
}
function drill(s) {
  let keys = ids(s, 0).concat(ids(s, 1)),
    open = keys.filter((id) => !(id in data.counts))
  start(names[s] + ' drill', [part((open.length ? open : keys).slice(0, s === 3 ? 9 : 10), 0)])
}
function arithmetic(i) {
  let a = 1 + (i % 20),
    b = 1 + Math.floor(i / 20)
  return {
    body: '<p>Calculate mentally.</p>',
    q: a + ' × ' + b,
    ans: [String(a * b)],
    why: 'Split the second factor. ' + a + ' × ' + (b - 1) + ' + ' + a + ' = ' + a * b + '.',
  }
}
function mental() {
  start('Mental arithmetic', [
    part(
      mix(range(400), rng(stamp(today()) / 86400000))
        .slice(0, 15)
        .concat(
          [0, 1, 2].flatMap((j) =>
            mix(range(16), rng(stamp(today()) / 86400000 + j))
              .slice(0, 5)
              .map((k) => 400 + 100 * j + k + 16 * ((j + Math.floor(stamp(today()) / 86400000)) % 6)),
          ),
        )
        .map((i) => '4-' + i),
      5,
    ),
  ])
}
function daily() {
  let seed = stamp(today()) / 86400000
  start('Daily set', [
    ...range(3).map((s) => part(setIds(s, 1, 4, seed), 5)),
    part(group(seed % 10, 0), 9),
  ])
}
function choose(s) {
  popup(
    icon(s) +
      '<h2>' +
      names[s] +
      '</h2>' +
      btn('Original short drills', 'drill(' + s + ')') +
      ' ' +
      filmButton(s) +
      ' ' +
      btn('Study guide', 'guide(' + s + ')') +
      (s === 3
        ? '<p class=gap>' +
          btn('Browse all passages', "go(2);document.getElementById('cases').scrollIntoView()") +
          '</p>'
        : '<h3 class=gap>Choose difficulty</h3><p>10 tasks · 12 min 30 s timed. Learn mode gives instant feedback.</p>' +
          tiers
            .map(
              (l, i) =>
                '<div class="row gap"><b>' +
                l +
                '</b><div>' +
                btn(
                  'Learn',
                  "start('Learn',[part(setIds(" + s + ',' + i + ',10,data.history.length),0)])',
                  '',
                ) +
                btn('Timed', 'timed(' + s + ',' + i + ',10,data.history.length)') +
                '</div></div>',
            )
            .join('') +
          '<small>Stretch is extra training beyond the sample mix.</small>') +
      '<h3 class=gap>Timed sections</h3>' +
      range(10)
        .map((f) =>
          btn(
            'Form ' +
              formLetters[f] +
              ' · ' +
              (s === 3 ? '60 questions · 90 min' : '20 tasks · 25 min'),
            'section(' + s + ',' + f + ')',
            'block soft',
          ),
        )
        .join(''),
  )
}
function tests() {
  return (
    title(
      'Practice tests',
      'Original practice · Work without notes. Each Core task has a 75-second pace guide. Allow about 90 seconds per academic question.',
    ) +
    clinicPanel() +
    '<div class="box row wrap"><div><h3>15-question diagnostic</h3><small>20 min 15 s · all four areas</small></div>' +
    btn('Start diagnostic', 'quick()', 'primary') +
    btn('Daily set · 24 min', 'daily()') +
    btn('Mental maths · 5 min', 'mental()') +
    '</div>' +
    adaptiveMenu() +
    '<h2>Section tests & drills</h2>' +
    cards('choose') +
    '<h2>Full-length mocks</h2><p>Each mock has 120 tasks and takes 3 h 15 min with the break. Timers keep running if you leave. Section tests share questions with the corresponding mock.</p>' +
    formNames
      .map(
        (t, i) =>
          '<div class="box row wrap"><b>Mock ' +
          formLetters[i] +
          '</b><span>' +
          t +
          '</span>' +
          btn('Start mock →', 'mock(' + i + ')', 'primary') +
          '</div>',
      )
      .join('') +
    '<p class=gap>Difficulty labels describe these exercises. The actual test may differ. Stretch includes extra figures and five-letter equations.</p><h2 id=cases>Academic passage library</h2><p>Each field has five short cases and seven extended cases. Each set has six questions. Methods and wording can repeat. Mocks A–C use cases 2–4 and D–J use cases 6–12.</p>' +
    fields
      .map(
        (name, f) =>
          '<details><summary>' +
          name +
          ' · ' +
          (scoreStats(3, f).rate ?? '—') +
          '% accuracy</summary>' +
          filmButton(5 + f) +
          range(12)
            .map(
              (v) =>
                '<div class="row gap"><b>' +
                (v + 1) +
                '. ' +
                get(group(f, v)[0]).body.split('<h3>')[1].split('</h3>')[0] +
                '</b><div>' +
                btn('Learn', 'caseSet(' + f + ',' + v + ',true)', '') +
                btn('9 min', 'caseSet(' + f + ',' + v + ')') +
                '</div></div>',
            )
            .join('') +
          '</details>',
      )
      .join('')
  )
}
function track() {
  let u = data.run
  if (!u) return
  let id = u.parts[u.at].items[u.pos],
    now = Date.now()
  u.spent ??= {}
  if (id) u.spent[id] = (u.spent[id] || 0) + Math.max(0, Math.min(now, u.end || now) - (u.since || now))
  u.since = now
}
const budget = (id) => (id[0] == 3 ? 90 : id[0] == 4 ? 10 : 75)
function pace() {
  let u = data.run,
    id = u.parts[u.at].items[u.pos]
  if (!id) return ''
  let spent = Math.floor(((u.spent?.[id] || 0) + Date.now() - (u.since || Date.now())) / 1000)
  return ' · ' + spent + ' / ' + budget(id) + 's'
}
function record(id, ok, u) {
  let t = (u.spent?.[id] || 0) / 1000,
    b = data.boxes[id]
  if (t) data.speed[id] = t
  if (!ok || t > budget(id) || u.flags[id])
    data.boxes[id] = {
      level: 0,
      due: today(),
      reason: !ok ? 'Missed' : u.flags[id] ? 'Flagged' : 'Slow',
    }
  else if (b) {
    let l = b.level + 1
    if (l >= 5) delete data.boxes[id]
    else
      data.boxes[id] = {
        level: l,
        due: iso(stamp(today()) + [0, 1, 3, 7, 14][l] * 86400000),
        reason: 'Recheck',
      }
  }
}
function summaryStats(s) {
  let a = scoreStats(s)
  return a.n
    ? a.rate + '% accuracy · ' + (a.avg ? a.avg + ' s avg' : 'Time unavailable')
    : 'Ready to practise'
}
function elapsed(h, a) {
  let values = a.map((id) => h.spent?.[id]).filter(Boolean)
  return values.length
    ? Math.round(values.reduce((x, y) => x + y) / 1000 / values.length) + ' s avg'
    : 'No timing'
}
const causes = [
  'Misread',
  'Rule missed',
  'Arithmetic slip',
  'Ran out of time',
  'Knowledge gap',
  'Similar options',
  'Lucky guess',
]
function tagUI(id) {
  return (
    '<p class=gap><label>What happened? <select onchange="tag(\'' +
    id +
    '\',this.value)"><option value="">Choose a cause</option>' +
    causes
      .map((x) => '<option ' + (data.tags[id] === x ? 'selected' : '') + '>' + x + '</option>')
      .join('') +
    '</select></label></p>'
  )
}
function tag(id, v) {
  data.tags[id] = v
  if (v && !data.boxes[id]) data.boxes[id] = { due: today(), level: 0, reason: 'Tagged' }
  save()
}
function dueIds() {
  return Object.keys(data.boxes).filter((id) => data.boxes[id].due <= today())
}
function notebook() {
  let due = dueIds(),
    all = Object.keys(data.boxes),
    freq = causes
      .map((c) => [c, Object.values(data.tags).filter((v) => v === c).length])
      .filter((x) => x[1])
      .sort((a, b) => b[1] - a[1])
  return (
    '<div class=box><h3>Mistake notebook · ' +
    due.length +
    ' due</h3><p>Missed, slow and flagged tasks return after 1, 3, 7 and 14 days when solved on pace. Tag causes below or in any result.</p>' +
    (due.length ? btn('Review due tasks', "start('Due review',[part(dueIds(),0)])", 'primary') : '') +
    '<p class=gap>Top causes · ' +
    (freq
      .slice(0, 2)
      .map((a) => a.join(' × '))
      .join(' · ') || 'No tags yet') +
    '</p>' +
    all
      .map(
        (id) =>
          '<details><summary>' +
          (names[id[0]] || 'Mental maths') +
          ' #' +
          (+id.split('-')[1] + 1) +
          ' · ' +
          data.boxes[id].reason +
          ' · ' +
          data.boxes[id].due +
          '</summary>' +
          tagUI(id) +
          btn('Retry', "start('Retry',[part(['" + id + "'],0)])") +
          '</details>',
      )
      .join('') +
    '</div><div class=box><h3>Next practice</h3>' +
    btn(names[weakest()], 'choose(' + weakest() + ')') +
    ' ' +
    btn(fields[weakest(true)], 'caseSet(' + weakest(true) + ',0)') +
    '<p class="gap muted">Suggestions prioritise low accuracy and untested areas.</p></div><h2>Session history</h2>'
  )
}
const checklist = [
  'Check your degree and any APS transition rules',
  'Match your name to your valid passport',
  'Upload a passport-style photo to the portal',
  'Pay and confirm your test centre and booking',
  'Run the demo under Exam Preparation',
  'Confirm reporting time, route and test-day instructions',
  'Pack your original valid passport',
]
function setup() {
  return (
    title('Exam setup', 'India · APS route · Official information checked 17 December 2026') +
    schedulePanel() +
    '<div class=split><div><h2>Registration & exam day</h2><div class=box><p>The initial requirement covers specified engineering, commerce, accounting, finance, economics and management degrees. Check the ' +
    link('APS India rules', 'https://aps-india.de/dmat/') +
    ' for your own application. Include your dMAT certificate with your APS documents when required.</p>' +
    checklist
      .map(
        (x, i) =>
          '<label class=task><input type=checkbox ' +
          (data.done['setup' + i] ? 'checked' : '') +
          ' onchange="data.done[\'setup' +
          i +
          '\']=this.checked;save()">' +
          x +
          '</label>',
      )
      .join('') +
    '<p class=gap>' +
    link('Register or sign in', official) +
    '</p><p>Use PayPal or a Visa or Mastercard credit card with 3D Secure. Debit cards are excluded. Cancellation by the deadline may incur a fee of up to 15%. After the deadline, no refund is due.</p>' +
    link('Read the official FAQ', faq) +
    '</div><h2>Results and retakes</h2><div class=box>Each module has a scaled score from 0 to 200 and a percentile rank. Raw practice percentages cannot reliably predict either. Retakes are unlimited. The certificate generally remains valid indefinitely, but universities may set their own requirements.</div></div><div><h2>Study preferences</h2><div class=box>' +
    ['Dark mode', 'Larger text', 'Reduce motion']
      .map(
        (x, i) =>
          '<label class=task><input type=checkbox ' +
          (data.prefs[i] ? 'checked' : '') +
          ' onchange="data.prefs[' +
          i +
          ']=this.checked;theme();save()">' +
          x +
          '</label>',
      )
      .join('') +
    '<p class=gap>Use the arrow keys to navigate tasks and F to flag a question outside answer fields.</p></div><h2>Progress backup</h2><div class=box><p>To transfer between devices, download your progress here, then open Setup on the other device and restore that file. Restore replaces the destination history. There is no automatic cloud sync.</p>' +
    btn('Download JSON', 'backup()') +
    '<p class=gap><label>Restore a Study Desk backup<input type=file accept=".json" onchange="restore(this.files[0])"></label></p></div></div></div>'
  )
}
function theme() {
  document.body.className = ['night', 'big', 'still'].filter((x, i) => data.prefs[i]).join(' ')
}
function backup() {
  download('dmat-progress.json', JSON.stringify({ version: 2, progress: data }), 'application/json')
}
async function restore(file) {
  if (!file) return
  try {
    let a = JSON.parse(await file.text()),
      x = a.progress
    if (
      a.version !== 2 ||
      !x ||
      !Array.isArray(x.history) ||
      !Array.isArray(x.miss) ||
      !x.counts ||
      !x.done ||
      !x.boxes ||
      !x.tags ||
      !x.speed ||
      !Array.isArray(x.prefs) ||
      !Number.isInteger(x.day) ||
      x.day < 0 ||
      x.day > 83 ||
      ![7, 30, 84].includes(x.days || 30) ||
      (x.exam && !/^\d{4}-\d\d-\d\d$/.test(x.exam))
    )
      throw Error()
    function inspect(o) {
      if (typeof o === 'string' && /[<>"'&\\]/.test(o)) throw Error()
      if (o && typeof o === 'object')
        for (let [k, v] of Object.entries(o)) {
          if (!/^[A-Za-z0-9-]+$/.test(k)) throw Error()
          inspect(v)
        }
    }
    inspect(x)
    let valid = (id) => typeof id === 'string' && /^[0-4]-\d+$/.test(id) && !!get(id)
    for (let id of [
      ...x.miss,
      ...Object.keys(x.boxes),
      ...Object.keys(x.counts),
      ...Object.keys(x.book || {}),
    ])
      if (!valid(id)) throw Error()
    for (let h of x.history) if (!h.items.every(valid) || !h.res) throw Error()
    if (
      x.run &&
      (!x.run.parts.every((p) => p.items.every(valid)) || !x.run.parts[x.run.at] || !x.run.res)
    )
      throw Error()
    if (confirm('Replace progress on this device with the selected backup?')) {
      localStorage.setItem('desk1', JSON.stringify(x))
      location.reload()
    }
  } catch {
    alert('Could not load this backup. Choose an unmodified Study Desk JSON file.')
  }
}
data.tags ??= {}
data.speed ??= {}
data.boxes ??= {}
data.prefs ??= []
for (let id of data.miss) data.boxes[id] ??= { level: 0, due: today(), reason: 'Missed' }
document.addEventListener('keydown', (e) => {
  if (
    page !== -1 ||
    !data.run ||
    modal.open ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.target.matches('input,select')
  )
    return
  let u = data.run,
    n = u.parts[u.at].items.length
  if (!n) return
  if (e.key === 'ArrowRight' && u.pos < n - 1) move(u.pos + 1)
  if (e.key === 'ArrowLeft' && u.pos) move(u.pos - 1)
  if (e.key.toLowerCase() === 'f') mark('flags')
})
theme()
go(0)
loadVideoLink()
windowVideoListener()
tick()
setInterval(tick, 500)
