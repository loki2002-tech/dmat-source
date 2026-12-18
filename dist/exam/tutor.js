// All diagrams are made from the same values as the corresponding exercise.
// A row is [rule, diagram, calculation, trap]. Explanations appear only after grading.
const chain = (...steps) =>
  '<div class="numberPath">' +
  steps.map((step) => '<span>' + step + '</span>').join('<i aria-hidden="true">→</i>') +
  '</div>'
function bars(label, values) {
  const max = Math.max(1, ...values.map((pair) => pair[1]))
  return (
    '<figure class="tuBars"><figcaption>' +
    label +
    '</figcaption>' +
    values
      .map(
        ([k, n]) =>
          '<div><span>' +
          k +
          '</span><div><i style="width:' +
          (100 * n) / max +
          '%"></i></div><b>' +
          n +
          '</b></div>',
      )
      .join('') +
    '</figure>'
  )
}
function splitBar(label, ...values) {
  const sum = values.reduce((a, [k, b]) => a + b, 0)
  return (
    '<figure class="tuParts"><figcaption>' +
    label +
    '</figcaption><div>' +
    values.map(([k, n]) => '<i style="flex:' + n + '"></i>').join('') +
    '</div><section>' +
    values.map(([k, n]) => '<span>' + k + ' <b>' + n + '</b></span>').join('') +
    '</section></figure>'
  )
}
function vectors(x, y, u, v) {
  const xmin = Math.min(0, x, x + u) - 1,
    xmax = Math.max(0, x, x + u) + 1,
    ymin = Math.min(0, y, y + v) - 1,
    ymax = Math.max(0, y, y + v) + 1
  const scale = Math.min(280 / (xmax - xmin), 137 / (ymax - ymin))
  const X = (t) => 170 + (t - (xmin + xmax) / 2) * scale,
    Y = (t) => 85 - (t - (ymin + ymax) / 2) * scale
  return (
    '<figure class=route><svg viewBox="0 0 340 173" role=img aria-label="Two displacements from the origin">' +
    range(xmax - xmin + 1)
      .map((i) => '<path stroke="#d5dfeb" d="M' + X(xmin + i) + ' ' + Y(ymin) + 'V' + Y(ymax) + '"/>')
      .join('') +
    range(ymax - ymin + 1)
      .map((i) => '<path stroke="#d5dfeb" d="M' + X(xmin) + ' ' + Y(ymin + i) + 'H' + X(xmax) + '"/>')
      .join('') +
    '<path stroke="#315570" stroke-dasharray="4 3" d="M' +
    X(0) +
    ' ' +
    Y(0) +
    'L' +
    X(x + u) +
    ' ' +
    Y(y + v) +
    '"/>' +
    [
      [0, 0, x, y, '#124e98'],
      [x, y, x + u, y + v, '#a50057'],
    ]
      .map(
        ([a, b, c, d, color], j) =>
          '<path stroke="' +
          color +
          '" stroke-width="3" d="M' +
          X(a) +
          ' ' +
          Y(b) +
          'L' +
          X(c) +
          ' ' +
          Y(d) +
          '"/><circle cx="' +
          X(c) +
          '" cy="' +
          Y(d) +
          '" r="5" fill="' +
          color +
          '"/><text fill="' +
          color +
          '" x="' +
          X(c) +
          '" y="' +
          (Y(d) + (j ? -9 : 16)) +
          '" text-anchor="middle" font-size="12">' +
          (j ? 'Finish' : 'Turn') +
          '</text>',
      )
      .join('') +
    '<circle cx="' +
    X(0) +
    '" cy="' +
    Y(0) +
    '" r="4" fill="#172531"/><text x="' +
    X(0) +
    '" y="' +
    (Y(0) - 9) +
    '" font-size="12" text-anchor="middle">Start</text></svg><figcaption>Start (0, 0) · Turn (' +
    x +
    ', ' +
    y +
    ') · Finish (' +
    (x + u) +
    ', ' +
    (y + v) +
    ')</figcaption></figure>'
  )
}
function shortCase(n, x) {
  const t = Math.floor(n / 60),
    j = Math.floor((n % 60) / 30),
    f = Math.floor((n % 30) / 3),
    i = n % 3
  const a = 3 + t + 4 * j,
    b = 2 + j,
    c = 4 + t + j,
    h = 3 + t + 3 * j,
    k = j ? 8 : 10,
    N = 600 + 600 * t + 1800 * j,
    p = 53 + t + 4 * j,
    m = 2 + t + 3 * j,
    week = 100 + 50 * t + 150 * j,
    q = 4 + t + 3 * j,
    F = 20 + 5 * t + 15 * j,
    r = 2 + t + 3 * j,
    w = 40 + t * 10 + j * 30
  const steps = [m]
  while (steps.at(-1) <= 20) steps.push(steps.at(-1) * 2 - 1)
  const costs = [30, 60, 120, 240].map((y) => ['Q = ' + y, (12 * N) / y + 2 * y])
  const rule = [
    [
      'Horizontal means the first number of each vector.',
      'Double both components of u before adding v.',
      'A dot product multiplies matching directions and then adds the products.',
    ],
    [
      'Gauge pressure measures only the extra pressure from the fluid.',
      'Absolute pressure includes the surface pressure.',
      'Opposing atmospheric forces cancel. Use the pressure difference times area.',
    ],
    [
      'Orders per year equal total units divided by units per order.',
      'Add ordering costs and the cost of holding average stock.',
      'For a batch Q, average stock is Q ÷ 2.',
    ],
    [
      'A percentage-point gap is the difference of the two percentages.',
      j
        ? 'To understand lived experience, use open responses.'
        : 'A fair comparison needs comparable groups at the start.',
      j
        ? 'The denominator includes everyone in both groups.'
        : 'Random allocation reduces systematic differences between groups.',
    ],
    [
      'Apply both operations in order.',
      'Start from the previous result, not the original input.',
      'Stop only after the value is greater than 20.',
    ],
    [
      'A 20% increase adds one fifth of the initial count.',
      'A 25% drop leaves three quarters of the new total.',
      'Work with a starting index of 100 to compare successive rates.',
    ],
    [
      'Find the good specimens in one batch first.',
      'Pay only for the specimens that can be repaired.',
      'Count both original passes and successful repairs.',
    ],
    [
      'At the crossover, extra hourly charges exactly offset the gap in fixed costs.',
      'The fixed fee applies once.',
      'Compare both totals for the same number of hours.',
    ],
    [
      'The ten items split into red and blue.',
      'Replacement restores the original chance on each draw.',
      'Drawing blue changes the total, but leaves every red item in the bag.',
    ],
    [
      'The overlap belongs to both sets, so remove it for A alone.',
      'Add both groups and remove one copy of the overlap.',
      'Subtract the selected records from the total.',
    ],
  ][f][i]
  const calc = [
    [
      a + ' + (−2) = ' + (a - 2),
      '2 × (−' + b + ') + ' + c + ' = ' + (c - 2 * b),
      a + ' × (−2) + (−' + b + ') × ' + c + ' = −' + (2 * a + b * c),
    ],
    [
      h + ' × ' + k + ' = ' + h * k + ' kPa',
      '100 + (' + h + ' + 2) × ' + k + ' = ' + (100 + (h + 2) * k) + ' kPa',
      h * k + ' kPa × 3 m² = ' + 3 * h * k + ' kN',
    ],
    [
      N + ' ÷ 60 = ' + N / 60 + ' orders',
      N / 60 + ' × €12 + 30 × €4 = €' + (N / 5 + 120),
      x.q.startsWith('Which')
        ? 'For each batch calculate 12 × ' +
          N +
          ' ÷ Q + 2 × Q. The lowest bar costs €' +
          Math.min(...costs.map((v) => v[1])) +
          '.'
        : 'Extra stock = (120 − 60) ÷ 2 = 30. Extra cost = 30 × €4 = €120.',
    ],
    [
      p + '% − 40% = ' + (p - 40) + ' percentage points',
      j
        ? 'Look for words describing how and why, rather than just a count.'
        : 'People chose whether to join. Those already motivated may have improved anyway.',
      j
        ? '(' + p + ' + 40) ÷ (100 + 100) = ' + (p + 40) + '/200.'
        : 'Randomly assign the willing volunteers before measuring outcomes.',
    ],
    [
      '2 × ' + m + ' − 1 = ' + steps[1],
      '2 × ' + steps[1] + ' − 1 = ' + steps[2],
      steps.length - 1 + ' arrows take you from ' + m + ' to ' + steps.at(-1) + '.',
    ],
    [
      week + ' + ' + week / 5 + ' = ' + (week * 12) / 10,
      (week * 12) / 10 + ' ÷ 4 × 3 = ' + (week * 9) / 10,
      '100 → 120 → 90. Ending 10 below 100 means a 10% decrease.',
    ],
    [
      '20 − 3 = 17. Multiply 17 × ' + q + ' = ' + 17 * q + '.',
      q + ' × 2 × €5 = €' + 10 * q,
      '(17 + 2) ÷ 20 = 19 ÷ 20 = 95%.',
    ],
    [
      '(' + F + ' − 5) ÷ (7 − 2) = ' + (F - 5) / 5 + ' hours',
      F + ' + 8 × 2 = €' + (F + 16),
      'B costs €89. A costs €' + (F + 24) + '. The gap is €' + (65 - F) + '.',
    ],
    [
      10 - r + ' ÷ 10 × 100 = ' + (100 - r * 10) + '%',
      r + '/10 × ' + r + '/10 = ' + r * r + '/100 = ' + r * r + '%',
      r + ' red − 0 red = ' + r + ' red. There are 9 items left.',
    ],
    [
      w + ' − 20 = ' + (w - 20),
      w + ' + 60 − 20 = ' + (w + 40),
      '150 − ' + (w + 40) + ' = ' + (110 - w),
    ],
  ][f][i]
  const visual = [
    () =>
      i === 2
        ? chain(
            a + ' × −2 = −' + 2 * a,
            '−' + b + ' × ' + c + ' = −' + b * c,
            'Sum = −' + (2 * a + b * c),
          )
        : vectors(i === 1 ? a * 2 : a, i === 1 ? -b * 2 : -b, -2, c),
    () =>
      chain(
        'Surface 100 kPa',
        (i === 1 ? h + 2 : h) + ' m deep',
        'Gauge ' + (i === 1 ? h + 2 : h) * k + ' kPa',
      ),
    () =>
      i === 0
        ? chain(N + ' units', '60 per order', N / 60 + ' orders')
        : i === 1
          ? splitBar('Yearly cost in euros', ['Orders', N / 5], ['Storage', 120])
          : bars('Total annual cost in euros', costs),
    () =>
      bars('Improved out of 100', [
        ['Joined', p],
        ['Declined', 40],
      ]),
    () => chain(...steps.slice(0, i === 2 ? steps.length : i + 2)),
    () =>
      bars('Visits', [
        ['Week 1', week],
        ['Week 2', (week * 12) / 10],
        ['Week 3', (week * 9) / 10],
      ]),
    () => splitBar('One batch of 20', ['Passed', 17], ['Repairable', 2], ['Lost', 1]),
    () =>
      bars('Cost at ' + [(F - 5) / 5, 8, 12][i] + ' hours', [
        ['Plan A', F + 2 * [(F - 5) / 5, 8, 12][i]],
        ['Plan B', 5 + 7 * [(F - 5) / 5, 8, 12][i]],
      ]),
    () => splitBar('Items in the bag', ['Red', r], ['Blue', 10 - r - (i === 2 ? 1 : 0)]),
    () =>
      splitBar(
        '150 records, counted once',
        ['A only', w - 20],
        ['Both', 20],
        ['B only', 40],
        ['Neither', 110 - w],
      ),
  ][f]()
  return [
    rule,
    visual,
    calc,
    [
      'Negative components point left or down. Keep their signs.',
      'Only add the 100 kPa surface term for absolute pressure.',
      'Batch size and average inventory are different.',
      'An observed difference does not prove the cause.',
      'Count the arrows, not the starting number.',
      'The second percentage has a different base.',
      'One failed specimen per batch stays unusable.',
      'Use the difference between rates when finding the crossover.',
      'Check whether an item goes back before the next draw.',
      'A record in both groups still counts as one record.',
    ][f],
  ]
}
function academicWalk(n, x) {
  if (n < 180) return shortCase(n, x)
  const extended = n >= 480,
    k = 2 + Math.floor((n - (extended ? 480 : 180)) / 60),
    i = n % 6,
    f = x.field
  let a = 10 * k,
    b = 100 * k,
    N = 2 ** (k + 1),
    s = 20 + 10 * k
  function teach(rule, diagram, lines, trap) {
    return [rule, diagram, lines[i] || x.why, trap]
  }
  if (!extended)
    switch (f) {
      case 0:
        return teach(
          'Add east and north separately. Distance travelled counts every leg, even when directions cancel.',
          i === 5
            ? chain('Two Q moves +10', 'Five P moves −10', 'Net north 0')
            : vectors((k + 2) * (i === 2 ? 2 : 1), i === 2 ? -4 : -2, -k, 5),
          [
            k + 2 + ' − ' + k + ' = 2 grid units',
            '−2 + 5 = 3 units. Each is 10 m, so 3 × 10 = 30 m.',
            '2 × ' + (k + 2) + ' − ' + k + ' = ' + (k + 4),
            '|' + (k + 2) + '| + |−2| + |−' + k + '| + 5 = ' + (2 * k + 9),
            'P + Q = Q + P because both add the same two pairs of numbers.',
            'Two Q moves add 10 north. Each P removes 2. Divide 10 by 2.',
          ],
          'Position measures where you finish. The energy meter measures all movement.',
        )
      case 1:
        return teach(
          'First choose the group in the denominator. Sensitivity starts with real defects. Precision starts with positive marks.',
          splitBar(
            '1,000 records',
            ['Detected', s],
            ['Missed', 100 - s],
            ['False alarm', 100 - s],
            ['Correct negative', 800 + s],
          ),
          [
            s + ' true positives + ' + (100 - s) + ' false alarms = 100 marks.',
            s + ' ÷ 100 × 100 = ' + s + '%.',
            'Add both kinds of error. ' + (100 - s) + ' + ' + (100 - s) + ' = ' + (200 - 2 * s) + '.',
            'Correct = ' +
              s +
              ' + ' +
              (800 + s) +
              ' = ' +
              (800 + 2 * s) +
              '. Divide by 10 to turn a count out of 1,000 into a percentage.',
            s + '/100 is the value for both rates because both groups contain 100 records.',
            'Precision changes from ' +
              s +
              '/100 to ' +
              s +
              '/110. Sensitivity stays at ' +
              s +
              '/100.',
          ],
          'A positive result is a flag for review. A confirmed defect is the reference finding.',
        )
      case 2:
        return teach(
          'Combine resistors before applying current = voltage ÷ resistance. Power = voltage × current.',
          bars('Equivalent resistance in ohms', [
            ['One', a],
            ['Series', 2 * a],
            ['Parallel', a / 2],
          ]),
          [
            a + ' + ' + a + ' = ' + 2 * a + ' Ω',
            a + ' V ÷ ' + 2 * a + ' Ω = 0.5 A',
            a + ' V × 0.5 A = ' + a / 2 + ' W',
            a / 2 + ' W × 2 h = ' + a + ' Wh',
            a + ' V ÷ ' + a / 2 + ' Ω = 2 A',
            'At fixed resistance, twice the voltage gives twice the current. The product grows by 2 × 2 = 4.',
          ],
          'Watts are power. Watt-hours measure accumulated energy.',
        )
      case 3:
        return teach(
          'Calculate dissolved mass first. Then divide the combined mass by the final volume.',
          splitBar('Solute in grams', ['Batch A', 2 * a], ['Batch B', 2 * (a + 20)]),
          [
            '2 L × ' + a + ' g/L = ' + 2 * a + ' g',
            4 * (a + 10) + ' g ÷ 4 L = ' + (a + 10) + ' g/L',
            2 * a + ' + ' + 2 * (a + 20) + ' = ' + 4 * (a + 10) + ' g',
            4 * (a + 10) + ' g ÷ (4 + 4) L = ' + (a + 10) / 2 + ' g/L',
            'The same mass occupies 2 L instead of 4 L. Dividing by half the volume doubles the result.',
            'More of B gives its higher concentration more weight. The blend moves closer to ' +
              (a + 20) +
              ' g/L.',
          ],
          'A plain average works only when the two starting volumes match.',
        )
      case 4:
        return teach(
          'Compare like quantities. Revenue is price × units, while profit subtracts both variable and fixed costs.',
          bars('Sales revenue in euros', [
            ['Week 1', 100 * a],
            ['Week 2', 90 * a],
          ]),
          [
            '100 × €' + a + ' = €' + 100 * a,
            '75 × €' + (a * 12) / 10 + ' = €' + 90 * a,
            '(100 − 75) ÷ 100 × 100 = 25%',
            'Price rose by 20%. Units fell by 25%. The magnitude is 25 ÷ 20 = 1.25.',
            '€' + 100 * a + ' − €' + 100 * k + ' − €100 = €' + (900 * k - 100),
            'The two weeks describe what happened. They do not isolate price from other influences.',
          ],
          'Percentage changes use week one as the base in this passage.',
        )
      case 5:
        return teach(
          'A stock is a total at one instant. A flow is an amount added or lost over time.',
          i === 4
            ? chain('Growth 35', 'Decay 40', 'Net −5')
            : i === 2
              ? chain('Start ' + b, 'Year 1 ' + (b + 20), 'Year 2 ' + (b + 40), 'Year 3 ' + (b + 60))
              : chain(
                  'Start ' + b,
                  'Add 60',
                  'Remove ' + (i === 3 ? 30 : 40),
                  'Close ' + (b + (i === 3 ? 30 : 20)),
                ),
          [
            '60 − 40 = +20 tonnes',
            b + ' + 20 = ' + (b + 20),
            b + ' + 3 × 20 = ' + (b + 60),
            '40 × 0.75 = 30. Subtract this release from 60.',
            'Growth of 35 minus decay of 40 is −5. A negative change makes the reserve a source.',
            'Three years add 20 + 20 + 20 only if the annual difference stays at 20.',
          ],
          'Do not compound an absolute annual increase as a percentage.',
        )
      case 6:
        return teach(
          'One split halves the candidates. The initial list is the starting point, not a step.',
          chain(...range(k + 2).map((j) => N / 2 ** j)),
          [
            'A match in the final position requires all ' + N + ' inspections.',
            N + ' ÷ 2 ÷ 2 = ' + N / 4,
            'Count the arrows. There are ' + (k + 1) + ' halvings before reaching 1.',
            N + ' to build + 4 × ' + (k + 1) + ' to search = ' + (N + 4 * (k + 1)),
            2 * N + ' becomes ' + N + ' after one extra halving. The remaining work is identical.',
            'For q queries the build cost per query is ' +
              N +
              ' ÷ q. As q grows this fraction shrinks.',
          ],
          'Pay for the index once. Do not rebuild it for each lookup.',
        )
      case 7:
        return teach(
          'Every item must pass both stages. The lower capacity sets the speed of the whole line.',
          bars('Units per hour', [
            ['Preparation', a + 10],
            ['Inspection', a],
            ['Two inspectors', a * 2],
          ]),
          [
            'The smaller of ' + (a + 10) + ' and ' + a + ' is ' + a + '.',
            a + ' units/hour × 6 hours = ' + 6 * a + ' units.',
            a + ' + ' + a + ' = ' + 2 * a,
            'The smaller of ' + (a + 10) + ' and ' + 2 * a + ' is ' + (a + 10) + '.',
            'New output − old output = ' + 6 * (a + 10) + ' − ' + 6 * a + ' = 60 units.',
            'Inspection gains 5 per hour. Preparation has 10 spare, so those five units can pass both stages.',
          ],
          'Parallel stations add capacity. Consecutive stages share the slower limit.',
        )
      case 8:
        return teach(
          'Write “out of whom?” after each count. The answer tells you what to divide by.',
          bars('Responses and supporters', [
            ['West replies', 100],
            ['West yes', s],
            ['East replies', 50],
            ['East yes', 20],
          ]),
          [
            '100 + 50 = 150 responses.',
            '50 replies ÷ 200 invited = 25%.',
            '20 in support ÷ 50 replies = 40%.',
            'West = ' +
              s +
              '%. East = 40%. Their mean is (' +
              s +
              ' + 40) ÷ 2 = ' +
              (s + 40) / 2 +
              '%.',
            'West gives 100 out of 150 responses. That is twice the contribution from East.',
            'Weighting adjusts the district totals. Within a district, people who reply may still be unusually supportive.',
          ],
          'Invited residents, respondents and supporters are different populations.',
        )
      case 9:
        return teach(
          'Test a claim against what was actually counted. Visits can repeat and population size changed.',
          bars('Annual visits and residents', [
            ['Visits 1', 600],
            ['Residents 1', 1000],
            ['Visits 2', 900],
            ['Residents 2', 1500],
          ]),
          [
            '900 − 600 = 300 extra visits.',
            '600 ÷ 1,000 = 0.6. Also 900 ÷ 1,500 = 0.6.',
            'A visitor going three times produces three visits but only one unique visitor.',
            'The festival and the new facility appeared together. Both could attract people.',
            'A fundraising committee has a possible interest in the outcome. Check its claim using an independent record.',
            'The totals rose by half. So did population. Neither calculation isolates the effect of the facility.',
          ],
          'Separate the observed numbers from the author’s explanation of them.',
        )
    }
  switch (f) {
    case 0:
      return teach(
        'Apply the quarter-turn first unless the question reverses the order. Change (x, y) to (−y, x), then add the shift.',
        i === 3
          ? chain(
              'P (' + (k + 2) + ', 1)',
              'Shift (' + (2 * k + 2) + ', 3)',
              'Turn (−3, ' + (2 * k + 2) + ')',
            )
          : i === 0
            ? chain(
                'P (' + (k + 2) + ', 1)',
                'Turn (−1, ' + (k + 2) + ')',
                'Shift (' + (k - 1) + ', ' + (k + 4) + ')',
              )
            : chain(
                'Q (' + (k + 5) + ', 5)',
                'Turn (−5, ' + (k + 5) + ')',
                'Shift (' + (k - 5) + ', ' + (k + 7) + ')',
              ),
        [
          'P turns to (−1, ' + (k + 2) + '). Add ' + k + ' to −1 to get ' + (k - 1) + '.',
          'Q turns to (−5, ' + (k + 5) + '). Its north value gains 2, giving ' + (k + 7) + '.',
          'Q east minus P east = (' + (k - 5) + ') − ' + (k - 1) + ' = −4.',
          'The translated point has north coordinate 1 + 2 = 3. Turning puts −3 in the east position.',
          'Q is 3 east and 4 north of P. Distance = √(3² + 4²) = √25 = 5.',
          'Rotate the gap (3, 4) to (−4, 3). Both lengths are 5. A common shift cancels.',
        ],
        'A rotation and a translation cannot generally be swapped.',
      )
    case 1:
      return teach(
        'Recall compares true positives to all actual defects. Precision compares them to all flagged records.',
        bars('Audit counts', [
          ['A detected', a / 2],
          ['A flags', a],
          ['B detected', 30],
          ['B flags', 40],
          ['B defects', 50],
        ]),
        [
          a + ' flags − ' + a / 2 + ' true positives = ' + a / 2 + ' false positives.',
          '30 ÷ 50 = 60% recall.',
          '30 ÷ 40 = 75% precision.',
          a / 2 + ' missed by A + (50 − 30) missed by B = ' + (a / 2 + 20),
          '(' + a + ' + 40) × €3 = €' + 3 * (a + 40),
          'For A the numerator stays ' +
            a / 2 +
            '. The flag count rises from ' +
            a +
            ' to ' +
            (a + 10) +
            ' while actual defects stay fixed.',
        ],
        'False alarms and missed defects are opposite types of error.',
      )
    case 2:
      return teach(
        'Efficiency tells you how much input becomes useful output. The rest becomes heat.',
        i === 1
          ? splitBar('Motor B in watts', ['Useful', 60 * (k + 1)], ['Heat', 40 * (k + 1)])
          : splitBar('Motor A in watts', ['Useful', 80 * k], ['Heat', 20 * k]),
        [
          b + ' × 80 ÷ 100 = ' + 80 * k + ' W',
          b + 100 + ' × (100 − 60) ÷ 100 = ' + 40 * (k + 1) + ' W',
          b + ' W × 5 h = ' + 5 * b + ' Wh',
          '(' + (b + 100) + ' − ' + b + ') W × 5 h = 500 Wh',
          b + ' × (0.90 − 0.80) = ' + 10 * k + ' W',
          'Energy = power × time. The power stays the same. Twice the time gives twice the energy.',
        ],
        'Input energy includes the wasted fraction. Do not apply efficiency when the question asks about input.',
      )
    case 3:
      return teach(
        'Two kilograms of feed make one kilogram of ideal product. Yield compares actual product to ideal product.',
        bars('Ideal and actual kg', [
          ['A ideal', a],
          ['A actual', 8 * k],
          ['B ideal', 20],
          ['B actual', 12],
        ]),
        [
          2 * a + ' ÷ 2 = ' + a + ' kg',
          8 * k + ' ÷ ' + a + ' × 100 = 80%',
          '12 ÷ (40 ÷ 2) × 100 = 60%',
          a + ' − ' + 8 * k + ' = ' + 2 * k + ' kg short for A. Add 20 − 12 = 8 kg short for B.',
          2 * a + ' kg × €2/kg = €' + 4 * a,
          'Doubling feed doubles the ideal amount. Taking the same percentage of that amount doubles output too.',
        ],
        'The feed itself is not the theoretical product mass.',
      )
    case 4:
      return teach(
        'For profit, subtract the cost of each unit from its price, then deduct fixed cost once.',
        chain('Sell €15', 'Unit cost €5', '€10 left per A unit', 'Fixed fee €' + b),
        [
          '€15 − €5 = €10',
          b + ' ÷ 10 = ' + a + ' units. Each contributes €10 to cover the fee.',
          'B costs €200 more upfront but saves €2 per item. €200 ÷ €2 = 100 items.',
          '120 × (€15 − €5) − €' + b + ' = €' + (1200 - b),
          '150 × €2 − €200 = €100',
          'Crossover compares two costs. Selling price appears in neither cost formula.',
        ],
        'Break-even asks when profit is zero. Crossover asks when two costs are equal.',
      )
    case 5:
      return teach(
        'Compute inflow minus release for each tank. Add that daily difference to the opening stock once per day.',
        chain('East +20 L/day', 'West −10 L/day', 'Total +10 L/day'),
        [
          '50 − 30 = 20 L per day.',
          '200 + 5 × (20 − 30) = 150 L.',
          50 * k + ' + 5 × 20 = ' + (50 * k + 100) + ' L.',
          50 * k + ' + 200 + 3 × 10 = ' + (50 * k + 230) + ' L.',
          'West receives 20 but needs 30. An extra 10 makes the change zero.',
          'East loses exactly what West gains. For any transfer x the total change is −x + x = 0.',
        ],
        'An internal transfer creates no new water.',
      )
    case 6:
      return teach(
        'Transmission time equals file size divided by speed. Include processing once if compression is needed.',
        bars('Seconds including preparation', [
          ['Original', 4 * k],
          ['A', 2 * k + 2],
          ['B', k + 6],
        ]),
        [
          4 * a + ' MB ÷ 10 MB/s = ' + 4 * k + ' seconds.',
          '2 + ' + 2 * a + ' ÷ 10 = ' + (2 * k + 2) + ' seconds.',
          '6 + ' + a + ' ÷ 10 = ' + (k + 6) + ' seconds.',
          a + ' out of ' + 4 * a + ' MB remains. That is 25%, so 75% was removed.',
          2 * a + ' ÷ 10 = ' + 2 * k + ' seconds. The file is already compressed.',
          'Changing the link speed affects the division by speed. The fixed processing times remain 2 and 6 seconds.',
        ],
        'A smaller file can still take longer when compression is slow.',
      )
    case 7:
      return teach(
        'Total time = number of batches × setup time + number of items × time per item.',
        bars('Minutes for a single batch', [
          ['Plan A', 20 + 4 * a],
          ['Plan B', 60 + 2 * a],
        ]),
        [
          '20 + 2 × ' + 2 * a + ' = ' + (20 + 4 * a) + ' min',
          '60 + ' + 2 * a + ' = ' + (60 + 2 * a) + ' min',
          'Four batches instead of one add 3 × 20 = 60 minutes.',
          '20 + 2x = 60 + x. Subtract x and 20 on both sides to get x = 40.',
          '2 × 60 + ' + 2 * a + ' = ' + (120 + 2 * a) + ' min',
          'Setup time adds directly to the total. Reducing it saves exactly the same number of minutes.',
        ],
        'Splitting an order repeats setup, not the number of items printed.',
      )
    case 8:
      return teach(
        'The sample is half daytime students. The population is three quarters daytime students. Give each group its population share.',
        splitBar('Four equally sized parts of the population', ['Daytime', 3], ['Evening', 1]),
        [
          a + ' + ' + (a + 20) + ' = ' + (2 * a + 20),
          '(' + a + ' + ' + (a + 20) + ') ÷ 2 = ' + (a + 10) + '%.',
          '(3 × ' + a + ' + ' + (a + 20) + ') ÷ 4 = ' + (a + 5) + '%.',
          a + 10 + ' − ' + (a + 5) + ' = 5 percentage points.',
          '400 × ' + (a + 5) + ' ÷ 100 = ' + 4 * (a + 5) + ' students.',
          'Changing the group weights does not reveal what nonrespondents in either group think.',
        ],
        'Use a simple mean only when both groups should have equal weight.',
      )
    case 9:
      return teach(
        'For each release calculate successful sessions divided by all sessions. Each person may start more than one session.',
        bars('Success per 100 sessions', [
          ['First', 50],
          ['Second', 60],
        ]),
        [
          50 * k + ' ÷ ' + b + ' × 100 = 50%.',
          120 * k + ' ÷ ' + 2 * b + ' × 100 = 60%.',
          120 * k + ' − ' + 50 * k + ' = ' + 70 * k + ' additional successes.',
          'The gain is 60 − 50 = 10 percentage points. Divide 10 by the starting 50 and multiply by 100 to get 20%.',
          'The measured rate rose from 50% to 60%. This is about sessions, not individual visitors.',
          'The publicity campaign started alongside the scans. Timing alone cannot separate their effects.',
        ],
        'A difference in percentage points and a relative increase answer different questions.',
      )
  }
}
function mathWalk(n, x) {
  const [a, b, c, d, e] = x.ans.map(Number),
    sum = a + b,
    gap = b - a,
    t = a + c,
    j = n % 20
  const pair = () => splitBar('A + B = ' + sum, ['A', a], ['B', b])
  if (n >= 10000) {
    const m = Number(x.body.match(/<br>(\d+) × A/)[1]),
      p = m * a + b
    const lines = [
      p + ' − ' + sum + ' = ' + (p - sum) + '. This leaves ' + (m - 1) + ' copies of A.',
      'A = ' + (p - sum) + ' ÷ ' + (m - 1) + ' = ' + a,
      'B = ' + sum + ' − ' + a + ' = ' + b,
    ]
    if (c) lines.push('C = ' + (b + c) + ' − ' + b + ' = ' + c)
    if (d) lines.push('D = ' + c * d + ' ÷ ' + c + ' = ' + d)
    if (e) lines.push('E = ' + (e + d - a) + ' + ' + a + ' − ' + d + ' = ' + e)
    return [
      'Subtract the first line from the second. Both contain one B, so B cancels.',
      splitBar('Second total = ' + p, ['First total', sum], ['Extra A terms', p - sum]),
      lines,
      'Remove one A as well as B. Only the extra copies remain.',
    ]
  }
  if (n < 60 && j < 5)
    return [
      'Read B from the second line. Undo the addition to find the starting value.',
      chain('A = ' + a, 'Add ' + gap, 'B = ' + b),
      [
        'Replace B to get A + ' + gap + ' = ' + b + '.',
        'Subtract ' + gap + ' on both sides. A = ' + b + ' − ' + gap + ' = ' + a + '.',
      ],
      'Check by adding the same amount back.',
    ]
  if (n < 60 && j < 10)
    return [
      'Add the two lines. Positive A and negative A cancel.',
      splitBar('The total plus the gap equals two copies of B', ['B', b], ['B', b]),
      [
        sum + ' + ' + gap + ' = ' + 2 * b + ' = B + B.',
        'Divide by two. B = ' + b + '.',
        'A = ' + sum + ' − ' + b + ' = ' + a + '.',
      ],
      'B is the larger value because B − A is positive.',
    ]
  if (n < 60 && j < 15) {
    const pairs = range(Math.floor(Math.sqrt(a * b)))
      .map((i) => i + 1)
      .filter((i) => (a * b) % i === 0)
    return [
      'List the whole-number pairs that multiply to the first total. Compare their differences.',
      chain(...pairs.map((i) => i + ' × ' + (a * b) / i + ' (gap ' + ((a * b) / i - i) + ')')),
      [
        'B is ' + gap + ' more than A. Choose ' + a + ' and ' + b + '.',
        'C + ' + a + ' = ' + t + ', so C = ' + t + ' − ' + a + ' = ' + c + '.',
      ],
      'The order matters. B is the larger factor.',
    ]
  }
  if (n < 60)
    return [
      'Write B, C and D using only A. Replace each letter in the first line.',
      chain('B = A + ' + gap, 'D = 2A', 'C = ' + t + ' − A'),
      [
        'A + (A + ' + gap + ') + 2A − (' + t + ' − A) = ' + (sum + d - c) + '.',
        'Subtracting C gives −' + t + ' + A. Count the A terms. 1 + 1 + 2 + 1 = 5.',
        '5A = ' +
          (sum + d - c) +
          ' − ' +
          gap +
          ' + ' +
          t +
          ' = ' +
          5 * a +
          '. Divide by 5 to get ' +
          a +
          '.',
        'B = ' +
          a +
          ' + ' +
          gap +
          ' = ' +
          b +
          ', D = 2 × ' +
          a +
          ' = ' +
          d +
          ', C = ' +
          t +
          ' − ' +
          a +
          ' = ' +
          c +
          '.',
      ],
      'A minus before parentheses reverses both signs inside.',
    ]
  if (n < 140)
    return [
      'The total contains two parts. Remove the part you already know.',
      pair(),
      [
        'B is given as ' + b + '. Replace B to get A + ' + b + ' = ' + sum + '.',
        'Subtract ' + b + ' from both sides. A = ' + sum + ' − ' + b + ' = ' + a + '.',
      ],
      'Put both parts back together to check the total.',
    ]
  if (n < 220)
    return [
      'Compare the first and last lines. The extra part is C.',
      splitBar('Three parts make ' + (sum + c), ['A + B', sum], ['C', c]),
      [
        'C = ' + (sum + c) + ' − ' + sum + ' = ' + c,
        'The second line gives A = ' + t + ' − ' + c + ' = ' + a,
        'The first gives B = ' + sum + ' − ' + a + ' = ' + b,
      ],
      'Subtract the whole first line, including B.',
    ]
  if (n < 300)
    return [
      'Express the other letters in terms of A, then insert them in the last line.',
      chain('B = ' + sum + ' − A', 'D = 2A', 'C = ' + t + ' − A'),
      [
        '(' + sum + ' − A) + 2A − (' + t + ' − A) = ' + (b + d - c) + '.',
        'The −A and +A cancel, leaving ' + sum + ' + 2A − ' + t + ' = ' + (b + d - c) + '.',
        '2A = ' +
          (b + d - c) +
          ' − ' +
          sum +
          ' + ' +
          t +
          ' = ' +
          2 * a +
          '. Divide by 2 to get A = ' +
          a +
          '.',
        'B = ' +
          sum +
          ' − ' +
          a +
          ' = ' +
          b +
          ', C = ' +
          t +
          ' − ' +
          a +
          ' = ' +
          c +
          ', D = 2 × ' +
          a +
          ' = ' +
          d +
          '.',
      ],
      'Subtracting (' + t + ' − A) adds A back.',
    ]
  return [
    'A square is a number multiplied by itself. Find the positive whole number that works.',
    chain(a + ' × ' + a + ' = ' + a * a, 'A = ' + a, 'B = ' + b, 'C = ' + c),
    [
      'B = ' + b * a + ' ÷ ' + a + ' = ' + b,
      'C = ' + (c + b) + ' − ' + b + ' = ' + c,
      'D = 2 × ' + a + ' = ' + d,
      'E = ' + (e + c) + ' − ' + c + ' = ' + e,
    ],
    'Undo division by 2 with multiplication by 2.',
  ]
}
function walkFor(id) {
  const x = get(id),
    n = Number(id.split('-')[1])
  if (id[0] == 4) return mentalWalk(x)
  return x.walk || (id[0] == 1 ? mathWalk(n, x) : id[0] == 3 ? academicWalk(n, x) : null)
}
function firstStep(id) {
  const w = walkFor(id)
  return w ? '<details><summary>Need a hint?</summary>' + w[0] + '</details>' : ''
}
function explainAnswer(id, attempt = []) {
  const x = get(id),
    w = walkFor(id)
  if (!w) {
    if (id[0] == 2) {
      let pos = 0
      const grid = x.body
        .slice(x.body.indexOf('<div class=latin'))
        .replace(/<b([^>]*)>(.*?)<\/b>/g, (_, attr, value) => {
          const ref = 'R' + (1 + Math.floor(pos / 5)) + 'C' + (1 + (pos++ % 5))
          return (
            '<b' +
            attr +
            '>' +
            (value === '?'
              ? x.ans[0]
              : value || x.why.match(new RegExp(ref + ' = ([A-E])'))?.[1] || '') +
            '</b>'
          )
        })
      return (
        grid +
        '<p>R means row and C means column. Cross out letters already in that row or column.</p>' +
        deeper(id).replace('<details>', '<details open>')
      )
    }
    return x.why + deeper(id).replace('<details>', '<details open>')
  }
  const [rule, picture, lines, trap] = w
  let note = ''
  if (id[0] == 1) {
    const j = x.ans.findIndex((v, k) => attempt[k] && v !== attempt[k])
    if (j >= 0)
      note =
        'Check ' +
        abc[j] +
        ' first. You entered ' +
        Number(attempt[j]) +
        '. The worked value is ' +
        x.ans[j] +
        '.' +
        mismatch(x, attempt)
  } else if (id[0] == 3 && attempt[0] && attempt[0] !== x.ans[0]) {
    const j = abc.indexOf(attempt[0]),
      why = x.feedback?.[j]
    note =
      'You chose ' +
      x.opts[0][j] +
      '. ' +
      (why && !/above the result|below the result/.test(why) ? why : '')
  }
  const steps = [].concat(lines)
  if (id[0] == 3 && !x.walk && !steps.includes(x.why)) steps.push(x.why)
  return (
    '<div class=tutor>' +
    (note ? '<p>' + note + '</p>' : '') +
    '<h3>How to solve it</h3><p>' +
    rule +
    '</p>' +
    picture +
    '<ol>' +
    steps.map((s) => '<li>' + s + '</li>').join('') +
    '</ol><p class=takeaway><b>Remember</b> · ' +
    trap +
    '</p>' +
    (id[0] == 1 ? deeper(id) : '') +
    '</div>'
  )
}
// Evaluate only the simple sums and products used by the equation bank.
function mismatch(x, attempt) {
  function value(side) {
    const tokens = side.trim().split(' ')
    let total = 0,
      term = Number(tokens[0])
    for (let i = 1; i < tokens.length; i += 2) {
      const n = Number(tokens[i + 1])
      switch (tokens[i]) {
        case '×':
          term *= n
          break
        case '÷':
          term /= n
          break
        case '+':
          total += term
          term = n
          break
        case '−':
          total += term
          term = -n
          break
        default:
          return NaN
      }
    }
    return total + term
  }
  for (const line of x.body
    .replace(/<br>/g, '|')
    .replace(/<[^>]+>/g, '')
    .split('|')) {
    if (!line.match(/[A-E]/g)?.every((c) => /^(?:[1-9]|1[0-9]|20)$/.test(attempt[abc.indexOf(c)])))
      continue
    const [left, right] = line.replace(/[A-E]/g, (c) => attempt[abc.indexOf(c)]).split(' = ')
    if (right === undefined) continue
    const a = value(left),
      b = value(right)
    if (Number.isFinite(a) && Number.isFinite(b) && a !== b)
      return (
        ' In ' +
        line +
        ', your numbers give ' +
        left +
        ' ≠ ' +
        right +
        '. The two sides are ' +
        a +
        ' and ' +
        b +
        '.'
      )
  }
  return ''
}
function mentalWalk(x) {
  const [a, b] = x.q.match(/\d+/g).map(Number)
  if (x.q.includes('%')) {
    const tenth = b / 10
    return [
      'Percent means out of 100. Find 10% by dividing by ten.',
      chain('100% = ' + b, '10% = ' + tenth, a + '% = ' + x.ans[0]),
      [
        'There are ' + a / 10 + ' groups of 10% in ' + a + '%.',
        tenth + ' × ' + a / 10 + ' = ' + x.ans[0],
      ],
      'Use the original quantity as the starting amount.',
    ]
  }
  const groups = b || a,
    k = Math.min(10, Math.floor(groups / 2)),
    second = groups - k
  return [
    b
      ? 'Multiplication counts equal groups. Split one factor into easier pieces.'
      : 'The little ² means multiply the number by itself.',
    k
      ? splitBar('Groups of ' + a, [k + ' × ' + a, k * a], [second + ' × ' + a, second * a])
      : chain('One group of ' + a, a),
    [
      a + ' × ' + groups + ' = ' + a + ' × (' + k + ' + ' + second + ')',
      a * k + ' + ' + a * second + ' = ' + x.ans[0],
    ],
    'Both parts must be multiplied by the same number.',
  ]
}
