// Extra drills have stable IDs after the original banks. They never replace mock items.
const equationStart = bank[1].length,
  passageStart = bank[3].length
for (const [a, b, c] of [
  [3, 5, 2],
  [6, 4, 8],
  [2, 9, 7],
  [7, 3, 4],
  [5, 6, 9],
  [4, 8, 3],
]) {
  const sum = a + b,
    t = 2 * a + 3 * b
  function add(lines, walk) {
    bank[1].push({
      q: 'Find A, B and C. Use whole numbers from 1 to 20.',
      body: '<div class=stim><h3>' + lines.join('<br>') + '</h3></div>',
      ans: [a, b, c].map(String),
      level: 1,
      why: walk[2].join(' '),
      walk,
    })
  }
  add(
    ['A + B = ' + sum, '2 × A + 3 × B = ' + t, 'C + B = ' + (b + c)],
    [
      'Make the A terms match by doubling the entire first line.',
      splitBar('Second line = ' + t, ['Twice the first line', 2 * sum], ['Extra B', b]),
      [
        'Double both sides. 2A + 2B = ' + 2 * sum + '.',
        'Subtract that from the second line. 3B − 2B = B = ' + t + ' − ' + 2 * sum + ' = ' + b + '.',
        'A = ' + sum + ' − ' + b + ' = ' + a + '.',
        'C = ' + (b + c) + ' − ' + b + ' = ' + c + '.',
      ],
      'Double B and the total as well as A.',
    ],
  )
  const u = b + c,
    v = a + c,
    total = sum + u + v
  add(
    ['A + B = ' + sum, 'B + C = ' + u, 'A + C = ' + v],
    [
      'Add all three lines. Count how many times each letter occurs.',
      splitBar('Two copies of every value', ['2A', 2 * a], ['2B', 2 * b], ['2C', 2 * c]),
      [
        sum + ' + ' + u + ' + ' + v + ' = ' + total + '. Each letter appears twice.',
        'Divide by 2. A + B + C = ' + total / 2 + '.',
        'Remove the pair B + C to get A = ' + total / 2 + ' − ' + u + ' = ' + a + '.',
        'Remove A + C to get B = ' + total / 2 + ' − ' + v + ' = ' + b + '.',
        'Remove A + B to get C = ' + total / 2 + ' − ' + sum + ' = ' + c + '.',
      ],
      'To isolate a letter, remove the pair that excludes it.',
    ],
  )
}
function reading(field, title, text, diagram, rows) {
  for (const [q, key, others, rule, steps, trap] of rows) {
    const choices = mix([key, ...others], rng(7861 + bank[3].length * 59)).map(String)
    bank[3].push({
      field,
      q,
      body: '<div class="stim wideCase"><h3>' + title + '</h3>' + text + '</div>',
      opts: [choices],
      ans: [abc[choices.indexOf(String(key))]],
      why: steps.at(-1),
      walk: [rule, diagram, steps, trap],
    })
  }
}
reading(
  1,
  'Two study groups',
  'A morning course has 80 learners. Of these, 75% pass. In an evening course 50% of 20 learners pass. Each person attends one course. Everyone takes the same test. Learners chose their course.',
  splitBar(
    'All 100 learners',
    ['Morning pass', 60],
    ['Morning fail', 20],
    ['Evening pass', 10],
    ['Evening fail', 10],
  ),
  [
    [
      'How many morning learners pass?',
      60,
      [75, 20, 65],
      'A percentage is a fraction out of 100.',
      ['75% = ¾. One quarter of 80 is 20.', 'Three quarters give 3 × 20 = 60.'],
      '75 describes a rate, not a head count.',
    ],
    [
      'What percentage passes overall?',
      70,
      [62.5, 65, 75],
      'Convert each rate to people before combining groups.',
      [
        'Morning gives 80 × 0.75 = 60. Evening gives 20 × 0.5 = 10.',
        '70 successes among 100 learners gives 70%.',
      ],
      '62.5% would give the two unequal groups equal weight.',
    ],
    [
      'Of those who failed, what fraction attended in the evening?',
      '1/3',
      ['1/2', '1/5', '1/7'],
      'Restrict the total to failures.',
      [
        '20 failed in the morning and 10 in the evening.',
        '10 of 30 failures were evening learners. Divide both numbers by 10 to get 1/3.',
      ],
      '1/2 is the failure rate within the evening group. The question reverses the condition.',
    ],
    [
      'If five more evening learners had passed, what would the new overall rate be?',
      75,
      [80, 55, 72.5],
      'Keep the total fixed.',
      ['60 + 10 + 5 = 75 passes.', '75 out of 100 is 75%.'],
      'A change in results does not add learners.',
    ],
    [
      'How much higher is the morning pass rate relative to the evening rate?',
      '50%',
      ['25%', '33%', '75%'],
      'Use the evening rate as the starting point.',
      ['75 − 50 = 25 percentage points.', '25 ÷ 50 = 0.5, a 50% relative increase.'],
      '25 percentage points describes the absolute gap.',
    ],
    [
      'What conclusion is supported?',
      'Morning learners had a higher pass rate.',
      [
        'Mornings caused higher marks.',
        'Switching guarantees a pass.',
        'Both groups had equal experience.',
      ],
      'Separate an observation from its cause.',
      [
        'Compare the measured rates of 75% and 50%.',
        'Learners chose their own timetable. Prior preparation could differ.',
      ],
      'A common test alone cannot control for different learners.',
    ],
  ],
)
reading(
  0,
  'Campus print plans',
  'A club prints posters in one order. Plan A costs €12 plus €0.30 per poster. Plan B costs €30 plus €0.15 per poster. There is no tax. Only whole posters can be ordered.',
  bars('Cost in cents for 100 posters', [
    ['A fixed', 1200],
    ['A printing', 3000],
    ['B fixed', 3000],
    ['B printing', 1500],
  ]),
  [
    [
      'What does A cost for 100 posters in euros?',
      42,
      [30, 120, 45],
      'Add the setup charge once.',
      ['100 × €0.30 = €30.', '€30 + €12 = €42.'],
      '€30 only pays for the printed sheets.',
    ],
    [
      'How many posters make the plans equally expensive?',
      120,
      [60, 100, 200],
      'Compare the extra setup charge with the saving on each poster.',
      [
        'B starts €18 higher and saves €0.15 per poster.',
        '1,800 cents ÷ 15 cents = 120 posters. Both plans cost €48.',
      ],
      'Use the difference between the rates.',
    ],
    [
      'At what smallest order is B cheaper?',
      121,
      [119, 120, 122],
      'First find the tie, then move to the next whole poster.',
      ['€18 ÷ €0.15 = 120.', 'At 121, B saves a further 15 cents and becomes cheaper.'],
      'A tie does not count as cheaper.',
    ],
    [
      'How many euros does B save at 200 posters?',
      12,
      [30, 18, 15],
      'Deduct the extra fee from the total printing savings.',
      ['200 × €0.15 = €30 saved on printing.', '€30 − €18 = €12 saved overall.'],
      'Both plans have setup charges.',
    ],
    [
      'With €51, what is the largest order under either plan?',
      140,
      [130, 170, 340],
      'Subtract each setup fee before dividing by its rate.',
      ['A allows (51 − 12) ÷ 0.30 = 130.', 'B allows (51 − 30) ÷ 0.15 = 140. Choose the larger count.'],
      'A lower fixed fee can still give fewer posters.',
    ],
    [
      'If only the setup fee for B falls by €6, what is the new tie quantity?',
      80,
      [40, 100, 160],
      'The saving per poster stays the same.',
      ['B now starts at €24. The gap is €24 − €12 = €12.', '1,200 cents ÷ 15 cents = 80 posters.'],
      'Change the fee before finding the difference.',
    ],
  ],
)
reading(
  2,
  'A solar charging station',
  'A panel delivers 600 watts for 3 hours. A charger stores 80% of the incoming energy. The battery begins empty and holds up to 2,000 watt-hours (Wh). Each bicycle needs 180 Wh from the battery. Energy in Wh equals watts multiplied by hours.',
  splitBar('Energy delivered in Wh', ['Stored', 1440], ['Lost', 360]),
  [
    [
      'How many Wh reach the charger?',
      1800,
      [600, 1440, 2000],
      'Power is energy per hour.',
      ['Each hour contributes 600 Wh.', '3 × 600 = 1,800 Wh.'],
      'Efficiency applies after energy reaches the charger.',
    ],
    [
      'How many Wh are stored?',
      1440,
      [1800, 1600, 360],
      'Multiply incoming energy by the fraction retained.',
      ['80% = 4/5. One fifth of 1,800 is 360.', 'Four fifths is 4 × 360 = 1,440 Wh, below the limit.'],
      'Capacity describes the maximum, not the input.',
    ],
    [
      'How many Wh are lost in charging?',
      360,
      [560, 120, 400],
      'Lost and stored energy add up to the input.',
      ['100% − 80% = 20%.', '20% of 1,800 Wh is 360 Wh.'],
      '560 Wh is the empty space in the battery.',
    ],
    [
      'How many bicycles can be fully charged after these three hours?',
      8,
      [10, 11, 6],
      'Share the usable energy in equal portions.',
      ['Stored energy = 600 × 3 × 0.8 = 1,440 Wh.', '1,440 ÷ 180 = 8 full charges.'],
      'Use stored energy before dividing.',
    ],
    [
      'How many minutes of this sunlight from empty would supply one bicycle?',
      22.5,
      [18, 30, 37.5],
      'Find the stored energy per minute.',
      [
        '600 × 0.8 = 480 Wh stored per hour. Divide by 60 for 8 Wh per minute.',
        '180 ÷ 8 = 22.5 minutes.',
      ],
      '18 minutes ignores charging losses.',
    ],
    [
      'After five hours from empty with no bicycles connected, how many Wh are in the battery?',
      2000,
      [2400, 3000, 1920],
      'Compare the calculated amount with the physical limit.',
      [
        '600 × 5 × 0.8 = 2,400 Wh potentially available.',
        'Only 2,000 Wh fit. The remaining 400 Wh cannot be stored.',
      ],
      'Check the capacity even if the multiplication is correct.',
    ],
  ],
)
const guidedSets = [
  ['Equation basics', 'Gleichungen', [60, 0, 5, 140, 10, 15].map((i) => '1-' + i)],
  ['Mixed equations', 'Gemischte Aufgaben', range(12).map((i) => '1-' + (equationStart + i))],
  ...['Pass rates', 'Print costs', 'Solar energy'].map((name, j) => [
    name,
    ['Bestehensquoten', 'Druckkosten', 'Solarenergie'][j],
    range(6).map((i) => '3-' + (passageStart + 6 * j + i)),
  ]),
]
function guidedStart(i) {
  let [en, de, items] = guidedSets[i]
  start(bi(en, de), [part(items, 0)])
}
function clinicPanel() {
  return (
    '<section class="box clinic"><div class=cap>' +
    bi('Guided practice · Untimed', 'Mit Anleitung · Ohne Zeitlimit') +
    '</div><h2>' +
    bi('Equations & academic reasoning', 'Gleichungen und akademisches Denken') +
    '</h2><p>' +
    bi(
      'Try a question, open a hint if needed, then check your answer for a diagram and worked steps.',
      'Versuche eine Aufgabe, nutze bei Bedarf den Hinweis und prüfe die Lösung mit einer Grafik und einzelnen Rechenschritten.',
    ) +
    '</p><div class="row wrap">' +
    guidedSets
      .map(([en, de, a], i) =>
        btn(bi(en, de) + ' · ' + a.length, 'guidedStart(' + i + ')', i ? '' : 'primary'),
      )
      .join('') +
    '</div></section>'
  )
}
