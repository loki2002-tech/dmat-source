const names = ['Figure Sequences', 'Mathematical Equations', 'Latin Squares', 'General Academic'],
  abc = 'ABCDE',
  range = (n) => Array.from({ length: n }, (_, i) => i)
function rng(seed) {
  return (n) => {
    seed = (seed * 16807) % 2147483647
    return seed % n
  }
}
function mix(arr, r) {
  arr = arr.slice()
  for (let i = arr.length - 1; i; i--) {
    let j = r(i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
function picture([p, a, c, d]) {
  let pos = [0, 1, 2, 3, 7, 11, 15, 14, 13, 12, 8, 4][p],
    co = (i) => [(i % 4) * 25 + 12.5, Math.floor(i / 4) * 25 + 12.5]
  return (
    '<svg viewBox="0 0 100 100" aria-label="Matrix"><rect width="100" height="100" fill="white"/>' +
    range(16)
      .map(
        (i) =>
          '<rect x="' +
          (i % 4) * 25 +
          '" y="' +
          Math.floor(i / 4) * 25 +
          '" width="25" height="25" fill="none" stroke="#aec5c0"/>',
      )
      .join('') +
    '<path transform="translate(' +
    co(pos) +
    ') rotate(' +
    a * 90 +
    ')" fill="' +
    (c ? '#ce4e27' : '#185890') +
    '" d="M0-10 10 3H4V9H-4V3H-10Z"/>' +
    (d < 0
      ? ''
      : '<circle transform="translate(' + co([5, 6, 10, 9][d]) + ')" r="8" fill="#177964"/>') +
    '</svg>'
  )
}
function core(s, i) {
  let r = rng(7621 + i * 7891 + s * 3467),
    k = i % 20,
    l = Math.floor(k / 5)
  if (!s) {
    let start = r(12),
      dir = r(2) ? 1 : -1,
      step = 1 + r(2),
      spin = l ? [1, 2, 3][r(3)] : 0,
      head = r(4),
      color = r(2),
      dot = r(4),
      turn = r(2) ? 1 : 3,
      acc = l === 3 && i % 2
    let frame = (t) => [
      (start + 120 + dir * (acc ? (t * (t + 1)) / 2 : t * step)) % 12,
      (head + t * spin) % 4,
      (color + (l >= 2 ? t : 0)) % 2,
      l >= 2 ? (dot + t * turn) % 4 : -1,
    ]
    let opts = [4, 5].map((t) => {
      let [p, a, c, d] = frame(t)
      return mix(
        [
          frame(t),
          [(p + dir + 12) % 12, a, c, d],
          [p, (a + 1) % 4, c, d],
          d < 0 ? [(p - dir + 12) % 12, a, c, d] : [p, a, c, (d + 2) % 4],
        ],
        r,
      )
    })
    return {
      q: 'Choose the next two frames in order.',
      body:
        '<div class=frames>' +
        range(4)
          .map((t) => picture(frame(t)))
          .join('') +
        '</div>',
      opts: opts.map((o) => o.map(picture)),
      ans: opts.map((o, j) => abc[o.findIndex((v) => String(v) == String(frame(j + 4)))]),
      why:
        'Follow the outer edge ' +
        (dir > 0 ? 'clockwise' : 'anticlockwise') +
        ' by ' +
        (acc ? '1, 2, 3, then 4 and 5 cells' : step + ' cell(s) per move') +
        '. The arrow ' +
        ['keeps its direction', 'turns 90° clockwise', 'turns 180°', 'turns 90° anticlockwise'][spin] +
        '. ' +
        (l >= 2
          ? 'Its colour alternates. The dot moves one place ' +
            (turn === 1 ? 'clockwise' : 'anticlockwise') +
            ' around the four middle cells.'
          : ''),
    }
  }
  if (s === 1) {
    let a = i === 43 ? 9 : 2 + r(7),
      b = a + 1 + r(8),
      c = 1 + r(8),
      d = 2 * a,
      m = b - a,
      n = a + b,
      e,
      w,
      ans = [a, b]
    if (!l) {
      e = ['A + ' + m + ' = B', 'B = ' + b]
      w = 'Subtract ' + m + ' from ' + b + ' to get A = ' + a + '.'
    }
    if (l === 1) {
      e = ['A + B = ' + n, 'B − A = ' + m]
      w =
        'Add both lines. 2B = ' + 2 * b + ', so B = ' + b + '. Subtract ' + m + ' to get A = ' + a + '.'
    }
    if (l === 2) {
      e = ['A × B = ' + a * b, 'B = A + ' + m, 'C + A = ' + (a + c)]
      ans.push(c)
      w =
        'Find a factor pair of ' +
        a * b +
        ' with gap ' +
        m +
        '. Only ' +
        a +
        ' and ' +
        b +
        ' work in positive integers. Subtract A from ' +
        (a + c) +
        ' for C.'
    }
    if (l === 3) {
      e = ['A + B + D − C = ' + (n + d - c), 'B = A + ' + m, 'D = 2 × A', 'A + C = ' + (a + c)]
      ans.push(c, d)
      w =
        'Replace B, D and C in line one. This gives 5A + ' +
        m +
        ' − ' +
        (a + c) +
        ' = ' +
        (n + d - c) +
        ', so 5A = ' +
        5 * a +
        '. Use A = ' +
        a +
        ' in the remaining lines.'
    }
    return {
      q: 'Find every value. Use integers from 1 to 20.',
      body: '<div class=stim><h3>' + e.join('<br>') + '</h3></div>',
      ans: ans.map(String),
      why: w,
    }
  }
  let order = () => mix(range(5), r),
    rows = order(),
    cols = order(),
    letters = order(),
    g = range(25).map((j) => abc[letters[(rows[Math.floor(j / 5)] + cols[j % 5]) % 5]]),
    target = r(25),
    peers = (j) => range(25).filter((v) => v % 5 === j % 5 || Math.floor(v / 5) === Math.floor(j / 5)),
    label = (j) => 'R' + (Math.floor(j / 5) + 1) + 'C' + ((j % 5) + 1)
  function solve(b) {
    let log = {}
    for (let t = 0; t < 25; t++) {
      let change = false
      for (let j of [target, ...range(25)])
        if (!b[j]) {
          let seen = peers(j).filter((v) => b[v]),
            left = [...abc].filter((x) => !seen.some((v) => b[v] === x))
          if (left.length === 1) {
            b[j] = left[0]
            let used = [...abc]
              .filter((x) => x !== b[j])
              .map(
                (x) =>
                  seen.filter((v) => b[v] === x).sort((u, v) => Number(!!log[u]) - Number(!!log[v]))[0],
              )
            log[j] = [
              ...new Set(used.flatMap((v) => log[v] || [])),
              label(j) +
                ' = ' +
                b[j] +
                ' (exclude ' +
                used.map((v) => b[v] + ' at ' + label(v)).join(', ') +
                ').',
            ]
            if (j === target) return log[j]
            change = true
          }
        }
      if (!change) break
    }
  }
  let best,
    path = []
  for (let t = 0; t < 120; t++) {
    let b = g.slice()
    b[target] = ''
    mix(range(25), r)
      .slice(0, 7 + l * 3)
      .forEach((v) => (b[v] = ''))
    let p = solve(b.slice())
    if (p && p.length > path.length) {
      path = p
      best = b
    }
    if (path.length >= l + 1) break
  }
  if (!best) {
    best = g.slice()
    best[target] = ''
    path = solve(best.slice())
  }
  return {
    q: 'Which letter replaces the question mark?',
    body:
      'Each row and column contains A–E exactly once.<div class=latin>' +
      best.map((x, j) => (j === target ? '<b class=target>?</b>' : '<b>' + x + '</b>')).join('') +
      '</div>',
    opts: [[...abc]],
    ans: [g[target]],
    why: 'Count rows from the top and columns from the left. ' + path.join(' '),
  }
}
function academic(form) {
  let out = [],
    r = rng(428 + form * 76),
    body,
    t = form
  function set(title, info) {
    body = '<div class=stim><b>' + title + '</b><br>' + info + '</div>'
  }
  function question(q, a, w, ...rest) {
    let choices = mix([String(a), ...rest.map(String)], r)
    out.push({ body, q, opts: [choices], ans: [abc[choices.indexOf(String(a))]], why: w })
  }
  function num(q, a, w, u = 1) {
    question(q, a, w, a + u, a + 3 * u, a - u)
  }
  for (let j = 0; j < 2; j++) {
    let x = 3 + t + j * 4,
      y = 2 + j,
      z = 4 + t + j
    set(
      j ? 'Robot coordinates' : 'Survey route',
      'Starting at (0, 0), travel by vector u = (' +
        x +
        ', −' +
        y +
        ') and then by v = (−2, ' +
        z +
        '). Add components separately. The dot product is the sum of matching component products.',
    )
    num(
      'What is the final horizontal coordinate?',
      x - 2,
      'Add the horizontal components, ' + x + ' − 2.',
    )
    num(
      'What is the vertical component of 2u + v?',
      z - 2 * y,
      'Double the negative vertical component before adding ' + z + '.',
    )
    num(
      'Find u · v.',
      -2 * x - y * z,
      'Both products are negative. Add −' + 2 * x + ' and −' + y * z + '.',
      2,
    )
    let h = 3 + t + 3 * j,
      k = j ? 8 : 10
    set(
      j ? 'Oil reservoir' : 'Freshwater tank',
      'Gauge pressure in kPa is ' +
        k +
        ' times depth in metres. Surface pressure is 100 kPa. Absolute pressure equals gauge pressure plus surface pressure. Force in kN equals gauge pressure times area in m².',
    )
    num('Gauge pressure at ' + h + ' m, in kPa?', k * h, 'Multiply ' + h + ' by ' + k + '.', k)
    num(
      'Absolute pressure 2 m deeper than ' + h + ' m, in kPa?',
      100 + k * (h + 2),
      'Add the surface pressure to ' + (h + 2) + ' × ' + k + '.',
      k,
    )
    num(
      'Net force on a 3 m² horizontal hatch at ' + h + ' m, with atmospheric pressure outside, in kN?',
      3 * k * h,
      'Atmospheric pressures cancel. Multiply ' + k * h + ' by 3.',
      k,
    )
    let n = 600 + 600 * t + 1800 * j
    set(
      j ? 'Library supply' : 'Warehouse orders',
      'Demand is ' +
        n +
        ' units per year. Each order costs €12. Annual storage costs €4 per unit of average stock. Average stock is half the batch size Q. Ignore shortages.',
    )
    num('How many orders of 60 units are needed per year?', n / 60, 'Divide annual demand by 60.', 5)
    num(
      'Annual ordering plus storage cost (€) at Q = 60?',
      n / 5 + 120,
      'Ordering costs €' + n / 5 + '. Storing 30 units on average adds €120.',
      60,
    )
    let sizes = [30, 60, 120, 240],
      cost = sizes.map((q) => (12 * n) / q + 2 * q)
    let min = Math.min(...cost),
      idx = cost.indexOf(min)
    if (cost.lastIndexOf(min) === idx)
      question(
        'Which listed batch size costs least?',
        sizes[idx],
        'In ascending batch order the costs are €' + cost.join(', €') + '.',
        ...sizes.filter((v, i) => i !== idx),
      )
    else
      num(
        'How much does annual storage cost increase (€) if Q rises from 60 to 120?',
        120,
        'Average stock rises by 30 units. Multiply by €4.',
        30,
      )
    let p = 53 + t + j * 4
    set(
      j ? 'Exercise and sleep' : 'Tutoring and grades',
      'Researchers compare 100 volunteers who chose a programme with 100 who declined. ' +
        p +
        ' participants and 40 nonparticipants improved. Participants reported higher motivation before the programme.',
    )
    num(
      'What is the improvement gap in percentage points?',
      p - 40,
      'Both denominators are 100. Subtract 40 from ' + p + '.',
      3,
    )
    if (j) {
      question(
        'Which data would best explore how participants experienced the programme?',
        'Open-ended interview transcripts',
        'Interviews allow participants to describe their experience in their own words.',
        'Improvement counts alone',
        'A single group average',
        'The programme budget',
      )
      question(
        'What fraction of all 200 volunteers improved?',
        p + 40 + '/200',
        'Use the combined improved count and the combined group size.',
        p + '/100',
        '40/100',
        p - 40 + '/200',
      )
    } else {
      question(
        'What limits a causal interpretation?',
        'Pre-existing motivation',
        'Motivation could influence both participation and improvement.',
        'Equal group sizes',
        'Having a comparison group',
        'Measuring improvement',
      )
      question(
        'Which follow-up best tests causality?',
        'Randomly allocate willing volunteers',
        'Random allocation balances likely confounders on average.',
        'Interview only participants',
        'Remove all non-improvers',
        'Double both self-selected groups',
      )
    }
    let a = 2 + t + j * 3
    set(
      j ? 'Sensor updates' : 'Loop tracing',
      'Start with x = ' +
        a +
        '. Each round doubles x and then subtracts 1. Stop immediately after x first exceeds 20.',
    )
    let v = 2 * a - 1,
      b = v * 2 - 1,
      count = 0,
      m = a
    while (m <= 20) {
      m = 2 * m - 1
      count++
    }
    num('Value after round one?', v, 'Compute 2 × ' + a + ' − 1.')
    num('Value after round two?', b, 'Apply the rule again to ' + v + '.', 2)
    num(
      'Number of rounds until stopping?',
      count,
      'The values are ' +
        range(count)
          .map((i) => 1 + (a - 1) * 2 ** (i + 1))
          .join(', ') +
        '. Stop at the first value above 20.',
    )
    let base = 100 + 50 * t + 150 * j
    set(
      j ? 'Train ridership' : 'Museum visitors',
      'Week one had ' +
        base +
        ' visits. Week two had 20% more than week one. Week three had 25% fewer than week two.',
    )
    num('Week two visits?', (base * 12) / 10, 'Add one fifth of ' + base + '.', 10)
    num('Week three visits?', (base * 9) / 10, 'Take three quarters of ' + (base * 12) / 10 + '.', 5)
    question(
      'Overall change from week one to three?',
      '10% decrease',
      '1.2 × 0.75 = 0.90. The second percentage has a larger base.',
      '5% decrease',
      '5% increase',
      'No change',
    )
    let q = 4 + t + j * 3
    set(
      j ? 'Composites' : 'Alloy testing',
      'A lab tests ' +
        q +
        ' batches with 20 specimens each. In every batch, 3 specimens fail. Two failed specimens per batch can be repaired. Each repair costs €5.',
    )
    num(
      'Total number passing initially?',
      17 * q,
      'Each batch has 17 passes. Multiply by ' + q + '.',
      3,
    )
    num(
      'Total repair bill (€) if all possible repairs are made?',
      10 * q,
      'Each batch needs two €5 repairs.',
      5,
    )
    num('Percentage usable after repairs?', 95, '19 out of 20 specimens are usable in every batch.', 1)
    let f = 20 + 5 * t + 15 * j
    set(
      j ? 'Bike rental' : 'Computing plans',
      'Plan A costs €' +
        f +
        ' plus €2 per hour. Plan B costs €5 plus €7 per hour. Usage is billed in whole hours.',
    )
    num(
      'For how many hours are costs equal?',
      (f - 5) / 5,
      'Divide the fixed cost difference of €' + (f - 5) + ' by the €5 hourly saving.',
    )
    num('Cost of A for 8 hours (€)?', f + 16, 'Add 8 × 2 to ' + f + '.', 4)
    num(
      'How much cheaper is A at 12 hours (€)?',
      89 - f - 24,
      'Plan B costs €89. Subtract €' + (f + 24) + '.',
      5,
    )
    let red = 2 + t + j * 3
    set(
      j ? 'Seed samples' : 'Coloured beads',
      'A bag contains ' +
        red +
        ' red and ' +
        (10 - red) +
        ' blue items. Draws are uniform. Replace each item before drawing again unless specified.',
    )
    num(
      'Probability of blue on one draw (%)?',
      100 - red * 10,
      'Divide the blue count by ten and multiply by 100.',
      2,
    )
    num(
      'Probability of two reds in a row (%)?',
      red * red,
      'With replacement multiply ' + red + '/10 by itself, then convert to percent.',
    )
    num(
      'Without replacement, after drawing a blue, how many red items remain?',
      red,
      'Only a blue item has been removed.',
    )
    let w = 40 + t * 10 + j * 30
    set(
      j ? 'Urban archives' : 'Language survey',
      'Of 150 records, ' +
        w +
        ' mention topic A and 60 mention B. Exactly 20 mention both. A historian selects records containing at least one topic for coding.',
    )
    num('How many mention A only?', w - 20, 'Subtract the 20 shared records from ' + w + '.', 5)
    num('How many records are selected?', w + 40, 'Add both counts and subtract the overlap once.', 10)
    num(
      'How many mention neither topic?',
      150 - w - 40,
      'Subtract the union of ' + (w + 40) + ' from 150.',
      5,
    )
  }
  return out
}
const bank = [0, 1, 2]
  .map((s) => range(60).map((i) => core(s, i)))
  .concat([[0, 1, 2].flatMap(academic)])
