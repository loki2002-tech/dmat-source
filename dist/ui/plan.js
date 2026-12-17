const dates = {
    '2027-01-16': ['4 Jan 2027', '8 Feb 2027'],
    '2027-03-13': ['1 Mar 2027', '5 Apr 2027'],
  },
  iso = (x) => new Date(x).toISOString().slice(0, 10),
  today = () => iso(Date.now() - new Date().getTimezoneOffset() * 60000),
  stamp = (d) => Date.parse(d + 'T00:00:00Z'),
  fmt = (d) =>
    new Date(stamp(d)).toLocaleDateString(
      globalThis.document?.documentElement?.lang === 'de' ? 'de-DE' : 'en-GB',
      { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' },
    )
const topics = [
  'Set up your exam',
  'Trace figure rules',
  'Solve equations and grids',
  'Measure your baseline',
  'Substitute and check',
  'Chain Latin deductions',
  'Track one shape',
  'Solve four-letter systems',
  'Trace two moving shapes',
  'Check your speed',
  'Full mock A',
  'Fix your two main errors',
  'Try five-letter systems',
  'Compare similar figures',
  'Protect grid accuracy',
  'Practise harder figures',
  'Rehearse in exam order',
  'Full mock B',
  'Check booking and errors',
  'Mix equation levels',
  'Speed up sequences',
  'Combine grids and equations',
  'Revisit slow answers',
  'Full mock C',
  'Academic rehearsal',
  'Target your weakest area',
  'Stretch Core rehearsal',
  'Short timed sets',
  'Prepare for test day',
  'Rest and reset',
]
const schedule = [
    0, 0, 2, 0, 1, 2, 0, 1, 0, 0, 0, 1, 1, 0, 2, 0, 0, 0, 0, 1, 0, 2, 1, 0, 2, 1, 0, 0, 1, 2,
  ],
  fieldPlan = [0, 0, 2, 0, 1, 2, 3, 4, 5, 6, 0, 0, 7, 8, 9, 3, 5, 0, 8, 4, 2, 1, 0, 0, 9, 6, 0, 7, 0, 0]
const lengthPlan = () => data.days || 30,
  exam = () => data.exam || '2027-01-16',
  daysLeft = () => Math.round((stamp(exam()) - stamp(today())) / 86400000),
  when = (d) => iso(stamp(exam()) - (lengthPlan() - d) * 86400000)
function phase(d) {
  if (lengthPlan() === 7) return [0, 3, 10, 11, 23, 28, 29][d]
  if (lengthPlan() === 84)
    return d < 10 ? d : d < 64 ? [10, 11, 12, 13, 14, 15, 16][(d - 10) % 7] : d - 54
  return d
}
function label(d) {
  return topics[phase(d)]
}
function syncDay() {
  data.day = Math.min(lengthPlan() - 1, Math.max(0, lengthPlan() - daysLeft()))
  save()
}
if (!data.planVersion) {
  data.previousChecks = data.done
  data.done = {}
  data.planVersion = 2
  syncDay()
}
if (data.lastVisit !== today()) {
  data.lastVisit = today()
  syncDay()
}
function setPlan(n, date) {
  if (!date || !Number.isFinite(stamp(date))) return
  data.days = n
  data.exam = date
  syncDay()
  go(1)
}
function checked(d, i) {
  return lengthPlan() + '-' + exam() + '-' + d + '-' + i
}
function scoreStats(s, f, level) {
  let a = Object.keys(data.counts).filter(
      (id) =>
        +id[0] === s &&
        (f == null || get(id).field === f) &&
        (level == null || (get(id).level === 3) === level),
    ),
    times = a.map((id) => data.speed?.[id]).filter(Boolean)
  return {
    n: a.length,
    rate: a.length ? Math.round((100 * a.filter((id) => data.counts[id]).length) / a.length) : null,
    avg: times.length ? Math.round(times.reduce((x, y) => x + y) / times.length) : null,
  }
}
function weakest(subject = false) {
  return range(subject ? 10 : 3).sort(
    (a, b) =>
      ((subject ? scoreStats(3, a) : scoreStats(a)).rate ?? 50) -
      ((subject ? scoreStats(3, b) : scoreStats(b)).rate ?? 50),
  )[0]
}
function tasks(d) {
  let j = phase(d),
    s = schedule[j],
    f = fieldPlan[j],
    tier = j < 7 ? 0 : j < 10 ? 1 : j < 12 ? 2 : 3
  let log = ['Tag mistakes and retry due items', 'go(5)', 15],
    demo = ['Check registration, passport and portal', 'go(6)', 25],
    guide = ['Review the solving method', 'guide(' + s + ')', 25],
    officialSet = ['Work through official examples', 'samples(' + s + ')', 40],
    subject = (f, v = 0) => [fields[f] + ' · passage and review', 'caseSet(' + f + ',' + v + ')', 25],
    dr = (s, l, count = 15, m = 35) => [
      names[s] + ' · ' + tiers[l] + ' × ' + count,
      'timed(' + s + ',' + l + ',' + count + ',' + d + ')',
      m,
    ],
    mixed = (n, m, l) => [
      'Core in order · ' + n + ' per section',
      'coreRun(' + n + ',' + l + ',' + d + ')',
      m,
    ]
  if (!j)
    return [
      demo,
      ['Read the official Core instructions', 'samples(0)', 35],
      ['Watch five official walkthroughs', 'openFilm(0)', 40],
      ['Read the academic guide', 'guide(3)', 30],
      ['Take the 15-question diagnostic', 'quick()', 25],
      ['Check answers and tag mistakes', 'go(5)', 25],
    ]
  if (j === 1)
    return [
      demo,
      officialSet,
      dr(0, 0),
      ['Official vector exercises', 'samples(3)', 40],
      subject(0),
      log,
    ]
  if (j === 2)
    return [
      ['Official equations', 'samples(1)', 30],
      ['Official Latin squares', 'samples(2)', 30],
      ['Official academic cases 2–4', 'samples(3)', 65],
      ['Try the portal demo', 'go(4)', 25],
      ['Review weak fields', 'go(5)', 30],
    ]
  if ([10, 17, 23].includes(j)) {
    let v = lengthPlan() === 84 && d < 64 ? Math.floor((d - 10) / 7) % 3 : [10, 17, 23].indexOf(j)
    return [['Mock ' + abc[v] + ' · allow 30 extra minutes for the break', 'mock(' + v + ')', 165], log]
  }
  if (j === 29)
    return [
      ['Easy Latin Squares · 20 minutes maximum', 'timed(2,0,16,29)', 20],
      ['Check passport and route, then rest', 'go(6)', 0],
    ]
  if (j === 28)
    return [
      ['Review mistakes', 'go(5)', 25],
      ['Mental arithmetic', 'mental()', 10],
      ['Skim method sheets', 'go(3)', 20],
      demo,
    ]
  if (j === 24)
    return [
      dr(weakest(), 2, 20, 40),
      ['Academic mock D · 60 questions', 'section(3,3)', 90],
      ['Review slow answers', 'go(5)', 35],
      log,
    ]
  if (j === 26)
    return [
      mixed(20, 75, 3),
      ['Review all three sections', 'go(5)', 50],
      ['Check exam-day rules', 'go(6)', 20],
      ['Practise difficult methods', 'go(3)', 20],
      log,
    ]
  if (j === 27) return [mixed(10, 45, 1), subject(f), log]
  if (j === 22) return [['Retry mistakes and slow answers', 'go(5)', 45], subject(f), log]
  if ([11, 18, 25].includes(j))
    return [
      ['Review the two most frequent causes', 'go(5)', 35],
      dr(weakest(), 2, 15, 40),
      subject(weakest(true)),
      ['Study the weakest Core method', 'guide(' + weakest() + ')', 40],
      demo,
      log,
    ]
  if ([3, 9, 16].includes(j))
    return [
      mixed(j === 3 ? 10 : j === 9 ? 15 : 16, 65, j === 3 ? 0 : j === 9 ? 1 : 2),
      subject(f),
      subject((f + 1) % 10),
      ['Review and correct the slowest tasks', 'go(5)', 50],
      log,
    ]
  if ([14, 21].includes(j))
    return [
      dr(2, 2, j === 14 ? 20 : 15, 40),
      dr(1, 2, j === 14 ? 10 : 15, 35),
      subject(f),
      subject((f + 1) % 10),
      guide,
      log,
      ['Mental arithmetic', 'mental()', 15],
    ]
  let n = j === 4 ? 10 : [5, 19].includes(j) ? 20 : [12, 13].includes(j) ? 12 : 15
  return [
    guide,
    dr(s, j === 7 ? 2 : j === 8 ? 1 : tier, n, 40),
    subject(f),
    j >= 15 ? subject((f + 3) % 10) : ['Compare official solutions', 'samples(' + s + ')', 25],
    ['Practise your weakest Core skill', 'timed(' + weakest() + ',1,10,' + d + ')', 30],
    ['Mental arithmetic and recall', 'mental()', 20],
    log,
  ]
}
function minutes(d) {
  return tasks(d).reduce((n, x) => n + x[2], 0)
}
function schedulePanel() {
  return (
    '<div class="box row wrap"><div><b>' +
    fmt(exam()) +
    ' · ' +
    (daysLeft() > 0 ? daysLeft() + ' days to go' : daysLeft() === 0 ? 'Exam day' : 'Date passed') +
    '</b><br><small>' +
    (dates[exam()]
      ? 'Register by ' + dates[exam()][0] + ' · Results ' + dates[exam()][1]
      : 'Custom date · verify your booking') +
    ' · ' +
    link('Confirm dates', official) +
    '</small></div>' +
    btn('Change plan', 'configure()') +
    '</div>'
  )
}
function configure() {
  popup(
    '<h2>Choose your schedule</h2><p>' +
      btn('30 days · 16 Jan 2027', "setPlan(30,'2027-01-16')") +
      '</p><p>' +
      btn('12 weeks · 13 Mar 2027', "setPlan(84,'2027-03-13')") +
      '</p><label>Custom exam date <input type=date id=custom value="' +
      exam() +
      '"></label><p class=gap>' +
      [7, 30, 84]
        .map((n) => btn(n + ' days', 'setPlan(' + n + ",document.getElementById('custom').value)"))
        .join(' ') +
      '</p><small>Changing plans keeps your scores and saves each checklist separately.</small>',
  )
}
function plan() {
  return (
    title(
      lengthPlan() + '-day study plan',
      'Up to three hours of study daily. Shorter sessions near the exam leave time for rest. Full mocks need 30 extra minutes for the break when you include review.',
    ) +
    schedulePanel() +
    head('Your selected day', btn('Today', 'syncDay();go(1)') + btn('Calendar ↓', 'calendar()')) +
    list(data.day) +
    '<h2>Daily schedule</h2>' +
    range(Math.ceil(lengthPlan() / 7))
      .map(
        (w) =>
          '<details ' +
          (Math.floor(data.day / 7) === w ? 'open' : '') +
          '><summary>Week ' +
          (w + 1) +
          ' · ' +
          fmt(when(7 * w)) +
          '</summary>' +
          range(Math.min(7, lengthPlan() - w * 7))
            .map((i) => {
              let d = 7 * w + i
              return btn(
                (tasks(d).every((_, k) => data.done[checked(d, k)]) ? '✓ ' : '') +
                  fmt(when(d)).slice(0, -5) +
                  ' · ' +
                  label(d) +
                  ' · ' +
                  minutes(d) +
                  ' min',
                'day(' + d + ')',
                'block ' + (d === data.day ? 'active' : ''),
              )
            })
            .join('') +
          '</details>',
      )
      .join('') +
    targets()
  )
}
function targets() {
  return (
    '<h2>Personal training targets</h2><p>From your study plan. These percentages are practice goals only. Compare them with your latest answer per task.</p><div class=box style="overflow:auto"><table><tr><th>Area</th><th>Now</th><th>20 days left</th><th>13 days</th><th>6 days</th><th>Final</th></tr>' +
    [
      [2, false, 85, 90, 95, 95],
      [1, false, 75, 85, 90, 90],
      [1, true, 50, 65, 75, 75],
      [0, false, 70, 80, 85, 85],
      [0, true, 45, 60, 70, 70],
      [3, null, 60, 70, 75, 75],
    ]
      .map(
        ([s, l, ...a]) =>
          '<tr><td>' +
          names[s] +
          (l ? ' · stretch' : '') +
          '</td><td>' +
          (scoreStats(s, null, l).rate ?? '—') +
          '</td>' +
          a.map((v) => '<td>' + v + '%</td>').join('') +
          '</tr>',
      )
      .join('') +
    '</table></div>'
  )
}
function download(name, content, type) {
  let a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
function calendar() {
  let lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Study Desk//dMAT//EN']
  range(lengthPlan()).forEach((d) =>
    lines.push(
      'BEGIN:VEVENT',
      'UID:dmat-' + lengthPlan() + '-' + exam() + '-' + d + '@desk',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''),
      'DTSTART;VALUE=DATE:' + when(d).replaceAll('-', ''),
      'SUMMARY:dMAT ' + (d + 1) + ' - ' + label(d),
      'DESCRIPTION:' +
        tasks(d)
          .map((x) => x[0] + ' (' + x[2] + ' min)')
          .join('\\n')
          .replaceAll(',', '\\,'),
      'END:VEVENT',
    ),
  )
  download('study.ics', lines.concat('END:VCALENDAR', '').join('\r\n'), 'text/calendar')
}
