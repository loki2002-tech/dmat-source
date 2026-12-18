const main = document.querySelector('main'),
  modal = document.querySelector('dialog'),
  nav = document.querySelector('nav'),
  pages = [
    'Overview',
    'Study plan',
    'Practice tests',
    'Study guide',
    'Resources',
    'Review',
    'Setup',
    'Videos',
    'Learn German',
  ]
let data = { day: 0, done: {}, counts: {}, miss: [], history: [], run: null },
  saved = true
try {
  Object.assign(data, JSON.parse(localStorage.getItem('desk1') || '{}'))
} catch {
  saved = false
}
function save() {
  try {
    localStorage.setItem('desk1', JSON.stringify(data))
  } catch {
    saved = false
  }
}
const btn = (text, cmd, cl = 'soft') =>
    '<button class="' + cl + '" onclick="' + cmd + '">' + text + '</button>',
  link = (label, url) => '<a target="_blank" rel="noopener" href="' + url + '">' + label + ' ↗</a>',
  pdf =
    'https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf#page=',
  official = 'https://www.d-mat.de/en/dmat-in-india/',
  faq = 'https://www.d-mat.de/en/faq-graduate-students-india/',
  docs = [9, 18, 25, 34],
  sol = [13, 20, 28, 38],
  video = [
    'FS-dMAT-Introduction-2',
    'ME-Introduction_dMAT',
    'LQ-Introduction_dMAT-1',
    'Subject-Module-Introduction_dMAT',
    'General-Introduction_dMAT',
  ].map((v) => 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_' + v + '.mp4')
const icons = [
  '<rect x="3" y="3" width="7" height="7" rx="1"/><circle cx="17" cy="6.5" r="3.5"/><path d="M6 14 10 21H2Z M14 14H21V21H14Z"/>',
  '<path d="M3 6H11M7 2V10M14 6H22M4 14L10 20M4 20L10 14M14 15H22M14 19H22"/>',
  '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3V21M15 3V21M3 9H21M3 15H21"/>',
  '<path d="M2 4Q8 2 12 6Q16 2 22 4V20Q17 18 12 21Q7 18 2 20ZM12 6V21"/>',
]
function icon(s) {
  return (
    '<span class=icon style="background:' +
    ['#ddf3ea', '#ebe7ff', '#ffeacb', '#dfeeff'][s] +
    ';color:' +
    ['#13725b', '#674cb6', '#a45812', '#2762a1'][s] +
    '"><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8">' +
    icons[s] +
    '</svg></span>'
  )
}
const title = (a, b) => '<h1>' + a + '</h1><p class=muted>' + b + '</p>',
  head = (a, b) => '<div class=row><h2>' + a + '</h2>' + b + '</div>'
function cards(action) {
  return (
    '<div class=grid>' +
    names
      .map((n, s) => {
        let ids = Object.keys(data.counts).filter((x) => x.split('-')[0] == s),
          good = ids.filter((x) => data.counts[x]).length
        return btn(
          '<div class=row>' +
            icon(s) +
            '<span style="font-size:21px">↗</span></div><h3>' +
            n +
            '</h3><small>' +
            (s === 3 ? '60 questions · 90 min' : '20 tasks · 25 min') +
            '</small><div class=bar><div style="width:' +
            (100 * good) / Math.max(1, ids.length) +
            '%"></div></div><small>' +
            good +
            ' / ' +
            ids.length +
            ' attempted correctly</small><small style="display:block">' +
            summaryStats(s) +
            '</small>',
          action + '(' + s + ')',
          'card',
        )
      })
      .join('') +
    '</div>'
  )
}
function list(d) {
  let t = tasks(d)
  return (
    '<div class=box><small>' +
    fmt(when(d)) +
    ' · ' +
    minutes(d) +
    ' min</small><div class=row><b>Day ' +
    (d + 1) +
    ' · ' +
    label(d) +
    '</b><small>' +
    t.filter((_, i) => data.done[checked(d, i)]).length +
    '/' +
    t.length +
    '</small></div>' +
    videoPair(d) +
    t
      .map(
        ([n, a, m], i) =>
          '<div class=task><input aria-label="Complete task ' +
          (i + 1) +
          '" type=checkbox ' +
          (data.done[checked(d, i)] ? 'checked' : '') +
          ' onchange="check(' +
          d +
          ',' +
          i +
          ',this.checked)">' +
          btn(n, a, '') +
          '<small>' +
          m +
          ' min</small></div>',
      )
      .join('') +
    '<div class="row gap">' +
    (d ? btn('← Previous', 'day(' + (d - 1) + ')') : '<span></span>') +
    (d < lengthPlan() - 1 ? btn('Next day →', 'day(' + (d + 1) + ')') : '') +
    '</div></div>'
  )
}
let page = 0
function day(d) {
  data.day = d
  save()
  go(1)
}
function check(d, i, v) {
  data.done[checked(d, i)] = v
  save()
  go(page, false)
}
function home() {
  let d = data.day,
    first = !data.history.length && !d,
    done = tasks(d).filter((_, i) => data.done[checked(d, i)]).length,
    examInfo = dates[exam()]
  return (
    '<section class="lead"><div class=leadText><div class=overline>Digital Master Test &nbsp; / &nbsp; India</div><h1>' +
    tr('Your dMAT preparation') +
    '</h1><p>' +
    tr(
      first
        ? 'Find your starting point with 15 questions across all four test areas.'
        : 'Continue your study plan or choose a section to practise at your own pace.',
    ) +
    '</p>' +
    btn(
      data.run ? 'Resume session →' : first ? 'Start diagnostic →' : 'Continue studying →',
      data.run ? 'resume()' : first ? 'quick()' : 'go(1)',
      'lightCTA',
    ) +
    '</div><div class=libraryPhoto role=img aria-label="Students in a library"></div></section>' +
    '<section class=datestrip><div><small>Test date</small><b>' +
    fmt(exam()) +
    '</b></div><div><small>Registration deadline</small><b>' +
    (examInfo ? localDate(examInfo[0]) : '—') +
    '</b></div><div><small>Days remaining</small><b>' +
    Math.max(0, daysLeft()) +
    '</b></div><div><small>Study day</small><b>' +
    (d + 1) +
    ' / ' +
    lengthPlan() +
    '</b></div>' +
    btn('Change plan', 'configure()', 'outline') +
    '</section>' +
    '<section class=practiceIndex>' +
    clinicPanel() +
    head('Practice by section', btn('All practice tests →', 'go(2)', 'textBtn')) +
    cards('choose') +
    '</section>' +
    '<div class="split deskLower"><div>' +
    head('Today’s checklist', btn('Full plan →', 'go(1)', 'textBtn')) +
    list(d) +
    '</div><div><h2>Study resources</h2><div class="box deskTools"><div class=cap>Video lessons</div><h3>' +
    films[selectedFilm][2] +
    '</h3><p class=muted>' +
    filmCount() +
    '</p>' +
    btn('▶ Open videos', 'go(7)', 'primary') +
    '<hr>' +
    link('Official sample questions', pdf + 3) +
    '<hr>' +
    btn('Learn German', 'go(8)', 'textBtn') +
    '<hr><a download href="revision.pdf">Revision PDF ↓</a><hr>' +
    btn('Review mistakes', 'go(5)', 'textBtn') +
    ' · ' +
    dueIds().length +
    ' ' +
    tr('due') +
    '</div></div></div>'
  )
}
function popup(html) {
  modal.innerHTML = html + '<br>' + btn('Close', 'modal.close()', '')
  modal.showModal()
}
function samples(s) {
  popup(
    '<h2>' +
      names[s] +
      '</h2><p>Try the official exercises first. Compare your reasoning with the solutions after you finish.</p>' +
      sources(s),
  )
}
function sources(s) {
  return (
    (s === 3 ? ['Vectors', 'Hydrostatics', 'Order quantity', 'Research strategies'] : [names[s]])
      .map(
        (n, j) =>
          '<p>' +
          n +
          '<br>' +
          link('Exercises', pdf + [docs[s], 40, 48, 53][j]) +
          ' · ' +
          link('Solutions', pdf + [sol[s], 46, 51, 56][j]) +
          '</p>',
      )
      .join('') + link('Watch walkthrough', video[s])
  )
}
const lessons = [
  [
    'Follow one feature at a time',
    'Find the same object in all four frames. Say its positions mentally, then count how many cells it travels each time. Check direction separately from orientation. A triangle may point up while moving sideways.',
    'At a boundary, test whether the object turns along the edge or bounces back. For diagonal motion, retain diagonal steps. Check for increasing step sizes. Objects cannot overlap or vanish.',
    'Imagine a dot moving around the perimeter of a 4 × 4 grid. It starts in the upper left and moves clockwise one cell each frame. Frame 4 is the top right. Frame 5 is directly below it and frame 6 is two cells below it.',
    'Predict both frames before looking at choices. If two options share a position, check colour and rotation.',
  ],
  [
    'Reduce the system to one unknown',
    'Start with a known value or a short equation. Replace that letter everywhere. For equal and opposite terms, add the equations to cancel one unknown. Each letter is an integer from 1 to 20.',
    'For a product, list factor pairs mentally and use the other condition to select one. If A × B = 24 and B − A = 2, the pair is 4 and 6. The pair 3 and 8 has the right product but the wrong gap.',
    'A + B = 17 and B − A = 5. Add both equations to obtain 2B = 22. Then B = 11 and A = 6. Check 6 + 11 = 17 and 11 − 6 = 5.',
    'Check every original equation. When subtracting a bracket, reverse the sign of every term inside.',
  ],
  [
    'Use both the row and the column',
    'A 5 × 5 grid uses five letters. Each must occur once per row and once per column. Cross out the letters present in either line through the question mark, mentally.',
    'If two candidates survive, scan for a nearly complete neighbouring line. A letter that has only one possible position in a row must go there. Carry that one deduction back to the target.',
    'Suppose the target row contains B and D. The column contains A and B. Candidates are C and E. If another cell in the column is forced to C by its own row, the target must be E.',
    'There are no Sudoku blocks. A letter appearing diagonally does not eliminate it.',
  ],
  [
    'Turn the passage into a rule',
    'Read the question, identify its unit and locate the needed definition in the passage. Translate it into one arithmetic operation or a logical comparison. Check the assumptions again before choosing one of four answers.',
    'Vectors add component by component. The dot product of (2, −3) and (4, 1) is 2 × 4 − 3 × 1 = 5. For a fluid of constant density, pressure increases by density × gravity × depth. Add surface pressure only for absolute pressure.',
    'For demand 600, order cost €10 and annual holding cost €2 per unit, a batch of 100 requires 6 orders. Average stock is 50 if it falls uniformly to zero. Total annual cost is 6 × €10 + 50 × €2 = €160. Compare that total across choices.',
    'A survey can show association. Self-selection can explain group differences. Random assignment strengthens causal inference, while random sampling helps generalise. Interviews explore experiences and quantitative comparisons measure differences. The four official cases illustrate possible topics, with no guarantee of repetition.',
  ],
]
function guide(s) {
  go(3)
  document.getElementById('lesson' + s).scrollIntoView()
}
function study() {
  return (
    '<div class=guide>' +
    '<a class="soft" href="revision.pdf" download>Revision PDF ↓</a> ' +
    btn('Print method sheets', 'window.print()') +
    title('Study guide', 'Digital Master Test · Core and General Academic Module') +
    '<div class=box><h3>Plan your pace</h3><p>Each Core subtest allows 25 minutes for 20 tasks. Aim for 5 tasks every 6 minutes 15 seconds. With about 60 academic questions in 90 minutes, budget roughly 90 seconds each, including passage reading.</p><p>Practise mentally. Written notes are prohibited. Skip a sticking point, then return within the section. Wrong answers carry no deduction. Make an informed guess before time runs out.</p>' +
    link('Official exam instructions', pdf + 6) +
    '</div>' +
    lessons
      .map(
        ([n, ...ps], s) =>
          '<section id="lesson' +
          s +
          '"><h2>' +
          icon(s) +
          ' ' +
          names[s] +
          '</h2><div class=box><h3>' +
          n +
          '</h3>' +
          ps
            .map(
              (p, j) =>
                '<p class="' +
                (j === 2 ? 'stim' : '') +
                '">' +
                (j === 2 ? '<b>Worked example</b><br>' : '') +
                p +
                '</p>',
            )
            .join('') +
          btn('Learn with 3 examples', 'mini(' + s + ',3)', 'primary') +
          ' ' +
          btn('5-item quiz', 'mini(' + s + ',5)') +
          ' ' +
          filmButton(s) +
          ' ' +
          btn('Official examples', 'samples(' + s + ')') +
          '</div></section>',
      )
      .join('') +
    '<h2>Review after every session</h2><div class=box>For each miss, decide whether you misread a condition, lacked a method or ran out of time. Explain the correct first step aloud. Retry the question tomorrow, then test the same skill on a different form three days later.</div></div>'
  )
}
function resources() {
  return (
    title(
      'Resources',
      'Official g.a.s.t. materials for the Indian APS route. PDF links use viewer page numbers, including the cover.',
    ) +
    btn('▶ Browse topic videos', 'go(7)', 'primary') +
    '<div class="box gap"><h3>Start with the test makers</h3><p>' +
    link('Official India page', official) +
    ' · ' +
    link('Full preparation booklet', pdf + 1) +
    ' · ' +
    link('Introduction video', video[4]) +
    '</p><p>' +
    link(
      'Participant portal',
      'https://account.gast.de/login?redirect=https:%2F%2Fwww.gast.de%2Fportal%2Fparticipant%2F%3Fproduct%3DDMAT&lang=en&product-id=7',
    ) +
    ' — sign in and open “Exam Preparation” for the interactive demo.</p>These are official sample exercises. No verified past paper is included.</div><h2>Exercises, solutions and walkthroughs</h2><div class=grid>' +
    names
      .map(
        (n, s) => '<div class=box>' + icon(s) + '<h3 class=gap>' + n + '</h3>' + sources(s) + '</div>',
      )
      .join('') +
    '</div><h2>Extra reading</h2><div class=box>' +
    link(
      'Math is Fun · Linear systems',
      'https://www.mathsisfun.com/algebra/systems-linear-equations.html',
    ) +
    [
      'calculus-volume-3/pages/2-3-the-dot-product',
      'college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid',
      'introductory-statistics-2e/pages/1-4-experimental-design-and-ethics',
    ]
      .map(
        (x, i) =>
          '<p class=gap>' +
          link(
            'OpenStax · ' + ['Dot products', 'Fluid pressure', 'Experimental design'][i],
            'https://openstax.org/books/' + x,
          ) +
          '</p>',
      )
      .join('') +
    '<p>' +
    link(
      'OpenStax · Price elasticity',
      'https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply',
    ) +
    '</p><p>' +
    link(
      'OpenStax · Concentration and dilution',
      'https://openstax.org/books/chemistry-2e/pages/3-3-molarity',
    ) +
    '</p><p>' +
    link(
      'MIT OpenCourseWare · Algorithms',
      'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
    ) +
    '</p></div><h2>Before your exam</h2><div class=box><p>Check your field and any transition rules with APS India. Verify current deadlines and centre availability before paying. The India page lists a valid passport as the accepted ID. Confirm reporting time and permitted items in your booking instructions.</p>' +
    link('APS India eligibility', 'https://aps-india.de/dmat/') +
    ' · ' +
    link('dMAT FAQ', faq) +
    ' · ' +
    link('Dates and registration', official) +
    '</div>'
  )
}
function go(p, top = true) {
  stopDE()
  stopVideo()
  modal.close()
  page = p
  nav.innerHTML = [0, 1, 8, 7, 2, 3, 4, 5, 6]
    .map((i) => btn(pages[i], 'go(' + i + ')', i === p ? 'active' : ''))
    .join('')
  main.className = p === 0 ? 'dashboard' : ''
  main.innerHTML =
    (!saved ? '<p>Browser storage unavailable. Keep this tab open.</p>' : '') +
    (data.run && p !== 0
      ? '<p>' +
        btn('Resume ' + data.run.name, 'resume()', 'primary') +
        ' Timer continues during navigation for timed sessions.</p>'
      : '') +
    [home, plan, tests, study, resources, review, setup, videoLibrary, learnPage][p]() +
    '<footer>Independent preparation · No affiliation with g.a.s.t. · Original drills and mock tests · Progress saved in this browser only' +
    (globalThis.location?.protocol === 'file:'
      ? ' · Offline copy'
      : ' · <a download href="dmat-source.zip">Download source code</a>') +
    '</footer>'
  if (top) scrollTo(0, 0)
}
const ids = (s, f) => range(s === 3 ? 60 : 20).map((i) => s + '-' + (i + (s === 3 ? 60 : 20) * f)),
  get = (id) => {
    let [s, i] = id.split('-')
    return s === '4'
      ? +i >= 400
        ? rapid(+i - 400)
        : arithmetic(+i)
      : +s < 3 && +i >= 10000
        ? newTask(+s, +i)
        : bank[s][i]
  },
  part = (items, min) => ({ items, min })
function start(name, parts) {
  if (data.run) track()
  if (data.run && !confirm(tr('Replace the current session? Unsubmitted answers will be lost.'))) return
  data.run = {
    name,
    parts,
    at: 0,
    pos: 0,
    spent: {},
    since: Date.now(),
    res: {},
    flags: {},
    checked: {},
    end: parts[0].min ? Date.now() + parts[0].min * 60000 : 0,
  }
  save()
  resume()
}
function resume() {
  main.className = ''
  modal.close()
  if (!data.run) return go(5)
  page = -1
  nav.innerHTML = btn('Study desk', 'go(0)')
  render()
  scrollTo(0, 0)
}
function correct(x, a) {
  return x.ans.every((v, j) => v === a?.[j])
}
function complete(id) {
  return get(id).ans.every((v, j) => data.run.res[id]?.[j])
}
function solution(id, a) {
  let x = get(id),
    ok = correct(x, a)
  return (
    '<div class="answer ' +
    (ok ? '' : 'bad') +
    '"><b>' +
    (ok ? 'Correct' : 'Your answer · ' + x.ans.map((v, j) => a?.[j] || '—').join(', ')) +
    '</b><p>Solution · ' +
    x.ans
      .map((v, j) =>
        x.opts
          ? x.opts[j][abc.indexOf(v)].startsWith('<svg')
            ? 'Frame ' + (5 + j) + ' = ' + v
            : v + ' · ' + x.opts[j][abc.indexOf(v)]
          : abc[j] + ' = ' + v,
      )
      .join(' / ') +
    '</p>' +
    explainAnswer(id, a) +
    '</div>'
  )
}
function display(id, a = [], lock = false) {
  let x = get(id)
  return (
    x.body +
    '<h3>' +
    x.q +
    '</h3>' +
    (x.opts
      ? x.opts
          .map(
            (o, j) =>
              (x.opts.length > 1 ? '<div>Frame ' + (5 + j) + '</div>' : '') +
              o
                .map(
                  (v, k) =>
                    '<button ' +
                    (lock ? 'disabled' : '') +
                    ' class="choice ' +
                    (a[j] === abc[k] ? 'chosen ' : '') +
                    (id[0] == 3 ? 'block' : '') +
                    '" onclick="pick(' +
                    j +
                    ",'" +
                    abc[k] +
                    '\')">' +
                    (id[0] == 2 ? '' : abc[k] + (id[0] == 0 ? '<br>' : '. ')) +
                    v +
                    '</button>',
                )
                .join(''),
          )
          .join('')
      : x.ans
          .map(
            (v, j) =>
              '<label>' +
              (id[0] == 4 ? 'Product' : abc[j]) +
              ' <input type=number min=1 max=' +
              (id[0] == 4 ? 400 : 20) +
              ' ' +
              (lock ? 'disabled' : '') +
              ' value="' +
              (a[j] || '') +
              '" oninput="pick(' +
              j +
              ',this.value,true)"></label>',
          )
          .join(''))
  )
}
function pick(j, v, typing = false) {
  let u = data.run,
    id = u.parts[u.at].items[u.pos]
  ;(u.res[id] ??= [])[j] = v
  save()
  if (!typing) render()
  else {
    let navCount = document.getElementById('answered')
    if (navCount) navCount.textContent = u.parts[u.at].items.filter(complete).length
  }
}
function move(i) {
  track()
  data.run.pos = i
  save()
  render()
  scrollTo(0, 0)
}
function mark(key) {
  let u = data.run,
    id = u.parts[u.at].items[u.pos]
  u[key][id] = !u[key][id]
  save()
  render()
  if (key === 'checked') main.querySelector?.('.answer')?.scrollIntoView?.({ block: 'start' })
}
function render() {
  let u = data.run,
    p = u.parts[u.at],
    a = p.items,
    i = u.pos,
    id = a[i],
    lock = u.checked[id]
  main.innerHTML =
    '<div class=quiz><div class=row><h2>' +
    u.name +
    '</h2><b class=tag id=timer>' +
    clock() +
    '</b></div>' +
    (id
      ? '<div class=box><div class=row><span class=cap>' +
        (names[id[0]] || 'Mental arithmetic') +
        ' · ' +
        (i + 1) +
        ' / ' +
        a.length +
        '</span>' +
        pin(id) +
        btn(u.flags[id] ? '★ Flagged' : '☆ Flag', "mark('flags')") +
        '</div><p class=muted>Work mentally · No notes · Flag and return if stuck.</p>' +
        display(id, u.res[id], lock) +
        (lock
          ? solution(id, u.res[id])
          : !p.min
            ? firstStep(id) + '<p class=gap>' + btn('Check answer', "mark('checked')") + '</p>'
            : '') +
        '<div class="row gap">' +
        (i ? btn('← Back', 'move(' + (i - 1) + ')') : '<span></span>') +
        (i < a.length - 1 ? btn('Next →', 'move(' + (i + 1) + ')', 'primary') : '') +
        btn(u.parts.length > 1 ? 'Submit section' : 'Finish session', 'finish(false)', 'primary') +
        '</div></div><details><summary>Question navigator · <span id=answered>' +
        a.filter(complete).length +
        '</span> of ' +
        a.length +
        ' answered</summary>' +
        a
          .map((v, j) =>
            btn(
              (u.flags[v] ? '★ ' : '') + (j + 1),
              'move(' + j + ')',
              'num ' + (j === i ? 'chosen' : complete(v) ? 'active' : ''),
            ),
          )
          .join('') +
        '</details>'
      : '<div class=box><h2>30-minute break</h2><p>The General Academic section starts when the timer reaches zero.</p>' +
        btn('End break early', 'finish(false)') +
        '</div>') +
    '</div>'
}
function clock() {
  let end = data.run.end
  if (!end) return 'Untimed'
  let t = Math.max(0, Math.ceil((end - Date.now()) / 1000))
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
}
function finish(auto, manual = false) {
  if (auto) modal.close()
  track()
  if (manual) auto = false
  let u = data.run,
    p = u.parts[u.at],
    left = p.items.filter((x) => !complete(x)).length
  if (!manual && !auto && p.items.length) {
    popup(
      '<h2>Submit this section?</h2><p>' +
        left +
        ' unanswered or incomplete. You cannot return to this section after submission.</p>' +
        btn('Submit', 'modal.close();finish(true,true)', 'primary') +
        ' ' +
        btn('Keep working', 'modal.close()'),
    )
    return
  }
  if (++u.at < u.parts.length) {
    u.pos = 0
    u.since = auto ? u.end : Date.now()
    u.end = (auto ? u.end : Date.now()) + u.parts[u.at].min * 60000
    save()
    if (page === -1) resume()
    else go(page, false)
    return
  }
  let items = u.parts.flatMap((p) => p.items),
    score = 0
  for (let id of items) {
    let ok = correct(get(id), u.res[id])
    data.counts[id] = ok
    record(id, ok, u)
    if (ok) score++
    data.miss = data.miss.filter((x) => x !== id)
    if (!ok) data.miss.push(id)
  }
  data.history.unshift({
    items,
    score,
    spent: u.spent,
    flags: u.flags,
    res: u.res,
    name: u.name,
    date: new Date().toLocaleDateString(),
  })
  data.run = null
  save()
  go(5)
}
function tick() {
  while (data.run?.end && Date.now() >= data.run.end) finish(true)
  let el = document.getElementById('timer')
  if (el && data.run) el.textContent = clock() + pace()
}
function review() {
  return (
    title(
      'Review',
      'Raw practice results only. Each complete task earns one point, with no deduction for mistakes. These results do not predict an official score.',
    ) +
    '<div class="box row wrap"><b>' +
    data.miss.length +
    ' questions to revisit</b>' +
    (data.miss.length
      ? btn('Retry mistakes', "start('Mistake review',[part(data.miss.slice(),0)])", 'primary')
      : btn('Start practice', 'go(2)')) +
    '</div>' +
    recentReport() +
    bookmarks() +
    notebook() +
    data.history
      .map(
        (h, j) =>
          '<div class=box><div class=row><h3>' +
          h.name +
          ' · ' +
          h.score +
          '/' +
          h.items.length +
          '</h3><small>' +
          h.date +
          '</small></div>' +
          names
            .concat(['Mental arithmetic'])
            .map((n, s) => {
              let a = h.items.filter((id) => id[0] == s)
              return a.length
                ? '<p>' +
                    n +
                    ' · ' +
                    a.filter((id) => correct(get(id), h.res[id])).length +
                    '/' +
                    a.length +
                    ' · ' +
                    elapsed(h, a) +
                    '</p>'
                : ''
            })
            .join('') +
          btn('Review answers', 'answers(' + j + ')') +
          '</div>',
      )
      .join('')
  )
}
function answers(j) {
  let h = data.history[j]
  main.innerHTML =
    '<div class=quiz>' +
    btn('← Results', 'go(5)') +
    '<h2>' +
    h.name +
    '</h2><p>Expand a question to review the solution and tag the cause of an error.</p>' +
    h.items
      .map(
        (id, i) =>
          '<details><summary>' +
          (i + 1) +
          ' · ' +
          (names[id[0]] || 'Mental arithmetic') +
          ' · ' +
          (correct(get(id), h.res[id]) ? 'Correct' : 'Review') +
          (h.flags?.[id] ? ' ★' : '') +
          ' · ' +
          (h.spent?.[id] ? Math.round(h.spent[id] / 1000) + 's' : '—') +
          '</summary><br>' +
          display(id, h.res[id], true) +
          solution(id, h.res[id]) +
          pin(id) +
          tagUI(id) +
          '</details>',
      )
      .join('') +
    '</div>'
  scrollTo(0, 0)
}
