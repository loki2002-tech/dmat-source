// Topics 0–3 follow the Core and Academic guides, 4 is orientation, 5–14 are fields.
// Each entry pairs a source with an original recall prompt and an answer.
const filmTopics = [...names, 'Start here', ...fields]
const films = [
  [
    4,
    4,
    'How the digital exam works',
    '3:32',
    'Which Core section comes first?',
    'Figure Sequences, followed by Mathematical Equations and Latin Squares.',
  ],
  [
    0,
    0,
    'Figure Sequences on screen',
    '0:52',
    'How many future frames do you need?',
    'Two. Predict frames five and six separately.',
  ],
  [
    1,
    1,
    'Mathematical Equations on screen',
    '0:57',
    'Is zero a valid value for a letter?',
    'No. The allowed integers are 1 to 20.',
  ],
  [
    2,
    2,
    'Latin Squares on screen',
    '1:06',
    'Which lines restrict the target cell?',
    'Its row and column. No diagonal or Sudoku box restriction applies.',
  ],
  [
    3,
    3,
    'General Academic Module on screen',
    '1:55',
    'How should you divide the 90 minutes?',
    'At about 60 questions, allow roughly 90 seconds each including reading.',
  ],
  [
    0,
    'rgdRlbbWQgA',
    'Rotations',
    'Corbettmaths',
    'An upward arrow turns clockwise 90° twice. Where does it point?',
    'Down. Track the direction separately from the cell it occupies.',
  ],
  [
    0,
    'J9op5M4uUHg',
    'Spotting patterns in sequences',
    'Corbettmaths',
    'A dot moves one, two, then three cells. Under the same increasing-step rule, what comes next?',
    'Four cells, then five. Follow the boundary rule even during a longer step.',
  ],
  [
    1,
    'FrECUQpaa80',
    'Solve by substitution',
    'Corbettmaths',
    'B = 2A and A + B = 18. Find both values.',
    'Replace B with 2A. Then 3A = 18, so A = 6 and B = 12.',
  ],
  [
    1,
    'phlus4x0UqM',
    'Solve by elimination',
    'Corbettmaths',
    'A + B = 15 and A − B = 3. Which letter cancels when you add?',
    'B cancels. Then 2A = 18, so A = 9 and B = 6.',
  ],
  [
    1,
    'ozP-vf99DK4',
    'Linear and nonlinear systems · stretch',
    'Corbettmaths',
    'A × A = 81. Which root is allowed?',
    'Only 9. Use the positive integer constraint to eliminate −9.',
  ],
  [
    2,
    'qu04xLNrk94',
    'Euler squares · background on Latin squares',
    'Numberphile',
    'A target row already has A, B, D. Its column has C and D. What fits?',
    'E. Exclude A, B, C and D. The extra pair constraints in Euler squares are outside dMAT practice.',
  ],
  [
    3,
    'hEWY6kkBdpo',
    'Read charts and compare data',
    'Crash Course',
    'A graph starts its vertical axis at 90. Values rise from 95 to 100. What is the actual increase?',
    'Five units. A shortened axis can make a small difference appear large.',
  ],
  [
    5,
    'fNk_zzaMoSs',
    'Vectors and displacement',
    '3Blue1Brown',
    'Add (4, −2) and (−1, 5).',
    'Add matching coordinates to get (3, 3).',
  ],
  [
    5,
    'LyGKycYT2v0',
    'Dot products and duality',
    '3Blue1Brown',
    'What is (2, 3) · (4, −1)?',
    '2 × 4 + 3 × (−1) = 5. The dot product is a number.',
  ],
  [
    6,
    'OyddY7DlV58',
    'Probability rules and patterns',
    'Crash Course',
    'With replacement, what is the chance of drawing red twice if half the items are red?',
    'One half times one half gives one quarter, or 25%.',
  ],
  [
    6,
    'Rf-fIpB4D50',
    'Survey sampling and bias',
    'Crash Course',
    'Which denominator gives a response rate?',
    'Use everyone invited. Divide responses by invitations.',
  ],
  [
    7,
    'b5SqYuWT4-4',
    'Fluids at rest and pressure',
    'Crash Course',
    'What happens to gauge pressure if depth doubles in the same uniform fluid?',
    'It doubles. Absolute pressure also includes surface pressure.',
  ],
  [
    7,
    'HXOok3mfMLM',
    'Electric current',
    'Crash Course',
    'At 12 V and 6 Ω, what is the current?',
    'I = V/R = 2 amperes.',
  ],
  [
    7,
    '-w-VTw0tQlE',
    'Circuit analysis',
    'Crash Course',
    'Two 10 Ω resistors are connected in parallel. What is their equivalent resistance?',
    '5 Ω. Two equal resistors in parallel halve the resistance.',
  ],
  [
    8,
    'AN4KifV12DA',
    'Water and solutions',
    'Crash Course',
    'A solution contains 20 g of salt in 4 L. What is its concentration?',
    'Divide mass by volume to get 5 g/L.',
  ],
  [
    8,
    '9h2f1Bjr0p4',
    'Properties of solutions',
    'Crash Course',
    'Add pure water until the volume doubles. How does concentration change?',
    'The mass of solute stays fixed, so the concentration halves.',
  ],
  [
    9,
    '3midaQqm7NM',
    'Price elasticity and marginal analysis',
    'Crash Course',
    'A 10% price increase corresponds to a 20% drop in demand. Find the elasticity magnitude using initial values.',
    '20 ÷ 10 = 2. Demand is elastic by this measure.',
  ],
  [
    9,
    'UWImfFax8Ew',
    'Revenue, profits and price',
    'Crash Course',
    'If sales total €900 and total costs are €740, what is profit?',
    '€160. Subtract total costs from revenue.',
  ],
  [
    9,
    'Q2gRAS08fE0',
    'Percentage change',
    'Corbettmaths',
    'A price drops from 80 to 60. What is the percentage decrease?',
    'Use the original base. 20 ÷ 80 = 25%.',
  ],
  [
    10,
    'aLuSi_6Ol8M',
    'The global carbon cycle',
    'Crash Course',
    'A forest absorbs 70 tonnes of carbon and releases 45. What is its net change?',
    'It stores 25 additional tonnes and acts as a net sink.',
  ],
  [
    11,
    'rL8X2mlNHPM',
    'Algorithms and search',
    'Crash Course',
    'How many times must you halve 32 to reach one?',
    'Five. The sequence is 32, 16, 8, 4, 2, 1.',
  ],
  [
    12,
    'kcOwC7uqJNE',
    'Production rates and direct proportion',
    'Corbettmaths',
    'A station processes 12 units per hour. How many in 5 hours at that rate?',
    '60 units. Multiply rate by time.',
  ],
  [
    12,
    '01l1a21qDaM',
    'Work, time and proportion',
    'Corbettmaths',
    'Two stages have rates of 18 and 12 per hour. Which limits steady output?',
    'The slower stage limits output to 12 per hour. Improving the faster stage alone will not help.',
  ],
  [
    13,
    'GtV-VYdNt_g',
    'Correlation and causation',
    'Crash Course',
    'Volunteers improve more than nonparticipants. Does that alone prove the programme worked?',
    'No. Self-selection and prior motivation could explain the difference.',
  ],
  [
    13,
    'kkBDa-ICvyY',
    'Controlled experiments',
    'Crash Course',
    'Why randomly assign people to groups?',
    'It helps balance confounding factors across groups on average.',
  ],
  [
    13,
    'hFV71QPvX2I',
    'Psychological research methods',
    'Crash Course',
    'Which method can explore how people experienced a programme in their own words?',
    'Open-ended interviews can reveal reasons and experiences.',
  ],
  [
    14,
    'NKEhdsnKKHs',
    'Arguments, premises and conclusions',
    'Crash Course',
    'A report counts more visits. Does it follow that more distinct people visited?',
    'No. A smaller number of people may have made repeated visits.',
  ],
  [
    14,
    '-wrCpLJ1XAw',
    'Induction and competing explanations',
    'Crash Course',
    'What weakens the claim that a new venue alone increased attendance?',
    'A plausible alternative cause, such as a festival that began at the same time.',
  ],
  [
    1,
    'QVKj3LADCnA',
    'Elimination with matrices · example from 2:34',
    'MIT OpenCourseWare',
    'How do you eliminate A from 2A + B = 10 and A + B = 6?',
    'Subtract twice the second equation from the first, giving −B = −2. Then B = 2 and A = 4.',
  ],
  [
    6,
    'MPRKc4UPoJk',
    'Conditional probability · 8 min 55 s',
    'MIT OpenCourseWare',
    'Of 100 students, 40 commute by train. Of these, 10 take a bus as well. What fraction of train users also take the bus?',
    'Use the train users as your denominator. 10/40 = 25%.',
  ],
  [
    11,
    'SE4P7IVCunE',
    'Bisection search · start at 35:51',
    'MIT OpenCourseWare',
    'A sorted list has 128 entries. How many halvings reduce it to one?',
    'Seven. Halve successively to 64, 32, 16, 8, 4, 2 and 1.',
  ],
]
const chapterStart = { QVKj3LADCnA: 154, SE4P7IVCunE: 2151 }
const isOfficial = (i) => typeof films[i][1] === 'number'
const filmURL = (i) =>
  isOfficial(i)
    ? video[films[i][1]]
    : 'https://www.youtube.com/watch?v=' +
      films[i][1] +
      (chapterStart[films[i][1]] ? '&t=' + chapterStart[films[i][1]] + 's' : '')
const watched = (i) => !!data.done['film' + i]
let selectedFilm = Number.isInteger(data.lastFilm) && films[data.lastFilm] ? data.lastFilm : 0
function openFilm(i) {
  selectedFilm = i
  data.lastFilm = i
  save()
  go(7)
}
function topicFilm(t) {
  let a = range(films.length).filter((i) => films[i][0] === t)
  openFilm(a.find((i) => !watched(i)) ?? a[0])
}
function filmButton(t, label = 'Video lessons') {
  return btn('▶ ' + label, 'topicFilm(' + t + ')', 'soft')
}
function videoPair(d) {
  let j = phase(d),
    f = [11, 18, 25].includes(j) ? weakest(true) : fieldPlan[j],
    s = [11, 18, 25].includes(j) ? weakest() : schedule[j]
  return (
    '<div class="vidlinks"><small>Watch before practice</small>' +
    (j === 0
      ? filmButton(4, 'Exam introduction') + filmButton(3, 'Academic walkthrough')
      : j === 29
        ? filmButton(2, 'Latin Squares')
        : filmButton(s, names[s]) + filmButton(5 + f, fields[f])) +
    '</div>'
  )
}
function toggleFilm(i) {
  data.done['film' + i] = !watched(i)
  save()
  document.getElementById('watchToggle').textContent = watched(i) ? '✓ Watched' : 'Mark watched'
  document.getElementById('watchToggle').setAttribute('aria-pressed', String(watched(i)))
  document.getElementById('watchedTotal').textContent = filmCount()
  document.getElementById('filmStatus' + i).textContent = watched(i) ? '✓' : '▶'
}
function filmCount() {
  return range(films.length).filter(watched).length + ' / ' + films.length + ' watched'
}
function related(i) {
  let t = films[i][0]
  if (t === 4) return btn('Start diagnostic', 'quick()', 'primary')
  if (t < 4) return btn('Try 3 examples', 'mini(' + t + ',3)', 'primary')
  let old = { 13: 0, 14: 24, 16: 3, 22: 21, 23: 15, 28: 9, 29: 9 }
  if (i in old)
    return btn(
      'Try 3 questions',
      "start('Video practice',[part(ids(3,0).slice(" + old[i] + ',' + (old[i] + 3) + '),0)])',
      'primary',
    )
  return btn('Try a practice passage', 'caseSet(' + (t - 5) + ',0,true)', 'primary')
}
const hindiLessons = {
  1: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%97%e0%a4%a3%e0%a4%a4-book-ncert-hindi-medium-full-course/#4',
    'Linear equations · रैखिक समीकरण',
  ],
  5: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%97%e0%a4%a3%e0%a4%a4-book-ncert-hindi-medium-full-course/#8',
    'Coordinate geometry · निर्देशांक ज्यामिति',
  ],
  6: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%97%e0%a4%a3%e0%a4%a4-book-ncert-hindi-medium-full-course/#16',
    'Probability · प्रायिकता',
  ],
  7: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%ad%e0%a4%a4%e0%a4%95-%e0%a4%b5%e0%a4%9c%e0%a4%9e%e0%a4%a8-book-ncert-hindi-medium-all-state-boards-full-course/#3',
    'Electricity · विद्युत',
  ],
  8: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%b0%e0%a4%b8%e0%a4%af%e0%a4%a8-%e0%a4%b5%e0%a4%9c%e0%a4%9e%e0%a4%a8-book-ncert-hindi-medium-full-course/#2',
    'Chemical reactions · रासायनिक अभिक्रियाएँ',
  ],
  10: [
    'https://www.magnetbrains.com/course/%e0%a4%95%e0%a4%95%e0%a4%b7-10%e0%a4%b5-%e0%a4%ad%e0%a4%a4%e0%a4%95-%e0%a4%b5%e0%a4%9c%e0%a4%9e%e0%a4%a8-book-ncert-hindi-medium-all-state-boards-full-course/#6',
    'Environment · हमारा पर्यावरण',
  ],
}
function hindiLinks(t) {
  const topic = hindiLessons[t]
  return (
    '<details class=help><summary>Hindi video courses · हिन्दी</summary><p>Magnet Brains school-level refreshers. Select the named chapter on the course page. These are supplementary lessons.</p>' +
    (topic
      ? '<p>' + link(topic[1], topic[0]) + '</p>'
      : Object.values(hindiLessons)
          .map(([url, n]) => '<p>' + link(n, url) + '</p>')
          .join('')) +
    '</details>'
  )
}
function videoLibrary() {
  let i = selectedFilm,
    [t, id, name, by, prompt, answer] = films[i],
    off = isOfficial(i)
  let matches = range(films.length).filter((j) => films[j][0] === t)
  let next =
    off && i < 4
      ? i + 1
      : (matches[matches.indexOf(i) + 1] ??
        (t === 4
          ? 1
          : t === 3
            ? 12
            : t === 2
              ? 4
              : t === 1
                ? 3
                : t === 0
                  ? 2
                  : t === 14
                    ? 0
                    : films.findIndex((f) => f[0] === t + 1)))
  return (
    head(
      'Video lessons',
      '<span id=watchedTotal aria-live=polite class=tag>' + filmCount() + '</span>',
    ) +
    '<div class="filmLayout"><aside class="box topicMenu"><b>Choose a topic</b><label class="mobileTopic">Topic <select onchange="topicFilm(+this.value)">' +
    [4, 0, 1, 2, 3, ...range(10).map((x) => x + 5)]
      .map(
        (x) =>
          '<option value="' +
          x +
          '" ' +
          (x === t ? 'selected' : '') +
          '>' +
          filmTopics[x] +
          '</option>',
      )
      .join('') +
    '</select></label><div class=topicList>' +
    [4, 0, 1, 2, 3, ...range(10).map((x) => x + 5)]
      .map(
        (x) =>
          (x === 5 ? '<div class=cap>Academic fields</div>' : '') +
          btn(filmTopics[x], 'topicFilm(' + x + ')', 'block ' + (x === t ? 'active' : '')),
      )
      .join('') +
    '</div></aside>' +
    '<div><div class="box film"><div class="row wrap"><span class=cap>' +
    filmTopics[t] +
    '</span><small>' +
    (off ? 'Official · g.a.s.t. · ' + by : 'YouTube · ' + by) +
    '</small></div><h2>' +
    name +
    '</h2>' +
    playerPanel(i) +
    '<div class="row wrap gap"><small>' +
    (off ? 'Exam interface' : 'Supplementary lesson') +
    '</small><button id=watchToggle aria-pressed="' +
    watched(i) +
    '" class=soft onclick="toggleFilm(' +
    i +
    ')">' +
    (watched(i) ? '✓ Watched' : 'Mark watched') +
    '</button></div>' +
    '<details class=help><summary>Video not playing?</summary><p>Try the direct link above. If it plays there, keep this tab open for practice. Embedded players can be affected by browser privacy settings, DNS filters or publisher restrictions.</p><p>To check the network, try the same link on this device over mobile data. If only Wi-Fi fails, the network or DNS settings may be involved. If both fail, try another browser. You can continue below without video.</p></details>' +
    hindiLinks(t) +
    shortLesson(i) +
    '<div class=recall><b>Quick check</b><p>' +
    prompt +
    '</p><details><summary>Show answer</summary>' +
    answer +
    '</details></div><div class="row gap wrap">' +
    related(i) +
    btn(off && i < 4 ? 'Next official video →' : 'Next lesson →', 'openFilm(' + next + ')') +
    '</div></div>' +
    '<div class=box><h3>' +
    filmTopics[t] +
    ' · playlist</h3>' +
    matches
      .map((j) =>
        btn(
          '<span id="filmStatus' +
            j +
            '">' +
            (watched(j) ? '✓' : '▶') +
            '</span> ' +
            films[j][2] +
            '<small style="display:block">' +
            (isOfficial(j) ? 'Official · ' + films[j][3] : 'YouTube · ' + films[j][3]) +
            '</small>',
          'openFilm(' + j + ')',
          'block ' + (i === j ? 'active' : ''),
        ),
      )
      .join('') +
    (t >= 5 ? btn('Academic walkthrough', 'openFilm(4)') : '') +
    '</div><div class=box><h3>Official walkthroughs</h3>' +
    range(5)
      .map((j) => btn(films[j][2] + ' · ' + films[j][3], 'openFilm(' + j + ')', 'block'))
      .join('') +
    '</div></div></div>'
  )
}
function loadVideoLink() {
  const hash = globalThis.location?.hash || ''
  if (hash === '#basics') {
    go(8)
    basics(0)
  } else if (hash === '#tutor') go(2)
  else if (hash === '#german') go(8)
  else if (hash === '#videos') go(7)
  else if (/^#lesson-\d+$/.test(hash)) {
    const i = Number(hash.slice(8)) - 1
    if (films[i]) openFilm(i)
  }
}
function windowVideoListener() {
  globalThis.addEventListener?.('hashchange', loadVideoLink)
}
