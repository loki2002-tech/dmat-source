const tiers = ['Foundation', 'Intermediate', 'Advanced', 'Stretch']
const latinSeeds = [
  [
    80, 81, 82, 83, 84, 100, 102, 103, 104, 120, 121, 122, 140, 142, 144, 180, 181, 182, 184, 200, 201,
    202, 204, 220, 221, 222, 223, 224, 240, 242, 243, 244, 260, 261, 263, 280, 282, 283, 300, 301, 302,
    304, 320, 321, 322, 323, 324, 340, 341, 342, 343, 344, 360, 361, 362, 364, 381, 383, 384, 400, 401,
    402, 403, 420, 421, 422, 423, 424, 440, 441, 443, 444, 460, 461, 464, 480, 481, 482, 483, 484,
  ],
  [
    85, 86, 87, 88, 89, 90, 94, 101, 105, 106, 108, 109, 110, 114, 123, 125, 127, 128, 129, 130, 133,
    134, 141, 143, 146, 147, 148, 149, 150, 152, 160, 161, 162, 163, 165, 166, 167, 168, 169, 172, 173,
    183, 185, 186, 188, 189, 203, 205, 206, 207, 208, 209, 212, 214, 225, 228, 229, 230, 232, 241, 245,
    247, 249, 250, 251, 252, 253, 262, 264, 265, 266, 267, 270, 271, 272, 273, 281, 284, 286, 287,
  ],
  [
    91, 92, 93, 96, 107, 112, 118, 124, 126, 131, 136, 138, 139, 145, 151, 154, 158, 159, 164, 171, 174,
    177, 178, 187, 191, 193, 196, 210, 213, 215, 216, 217, 218, 219, 226, 227, 231, 235, 237, 239, 246,
    248, 254, 255, 259, 268, 269, 275, 276, 277, 285, 294, 295, 314, 315, 317, 326, 337, 339, 347, 350,
    351, 352, 365, 371, 372, 373, 375, 376, 377, 378, 379, 390, 393, 397, 398, 409, 410, 413, 414,
  ],
  [
    95, 97, 98, 99, 111, 113, 115, 116, 117, 119, 132, 135, 137, 153, 155, 156, 157, 170, 175, 176, 179,
    190, 192, 194, 195, 197, 198, 199, 211, 233, 234, 236, 238, 256, 257, 258, 274, 278, 279, 296, 297,
    298, 299, 309, 313, 316, 318, 319, 333, 335, 336, 338, 355, 356, 357, 358, 359, 369, 370, 391, 392,
    394, 395, 396, 399, 415, 416, 417, 418, 432, 439, 453, 455, 456, 459, 470, 474, 479, 493, 496,
  ],
]
function series(i, l, fresh = false) {
  const r = rng(78413 + i * 7127 + l * 431),
    loop = [0, 1, 2, 3, 7, 11, 15, 14, 13, 12, 8, 4],
    inner = [5, 6, 10, 9],
    start = r(12),
    dir = r(2) ? 1 : -1,
    head = r(4),
    color = r(2),
    spin = l ? 1 + r(3) : 0,
    step = r(2) + 1,
    base = r(4),
    rot = r(2) ? 1 : 3,
    acc = l >= 2 && i % 2,
    alt = l === 3 || (l && i % 3 === 0)
  const bounce = (t) => 3 - Math.abs(3 - (t % 6)),
    line = i % 4,
    walk = (t) =>
      alt
        ? [
            line * 4 + bounce(t),
            ((line + 1) % 4) * 4 + bounce(t + 2),
            ((line + 2) % 4) * 4 + bounce(t + 1),
            ((line + 3) % 4) * 4 + bounce(t + 4),
          ]
        : [
            loop[(start + 120 + dir * (acc ? (t * (t + 1)) / 2 : t * step)) % 12],
            inner[(base + rot * t) % 4],
            inner[(base + rot * t + 2) % 4],
          ]
  const shifts = range(4).map(() => r(6)),
    speed = range(4).map(() => 1 + r(2))
  function frame(t) {
    if (fresh)
      return range(l + 1).map((j) => {
        let col = bounce(shifts[j] + (j === 0 && l > 1 ? (t * (t + 1)) / 2 : speed[j] * t)),
          row = (line + j) % 4
        return [
          i % 2 ? col * 4 + row : row * 4 + col,
          (head + (j + spin) * t + j) % 4,
          (color + j + (j || l > 1 ? t : 0)) % 2,
        ]
      })
    return walk(t + (alt ? start % 6 : 0))
      .slice(0, l + 1)
      .map((p, j) => [p, (head + (spin + j) * t + j) % 4, (color + j + (l >= 2 || j ? t : 0)) % 2])
  }
  function draw(f) {
    let desc = f
      .map(
        ([p, a, c], j) =>
          ['Arrow', 'Triangle', 'Flag', 'Kite'][j] +
          ' row ' +
          (1 + Math.floor(p / 4)) +
          ', column ' +
          (1 + (p % 4)) +
          ', ' +
          ['up', 'right', 'down', 'left'][a] +
          ', ' +
          (c ? 'orange' : 'blue'),
      )
      .join('. ')
    return (
      '<svg role="img" aria-label="' +
      desc +
      '" viewBox="0 0 100 100"><rect width="100" height="100" fill="white"/>' +
      range(16)
        .map(
          (p) =>
            '<rect x="' +
            (p % 4) * 25 +
            '" y="' +
            Math.floor(p / 4) * 25 +
            '" width="25" height="25" fill="none" stroke="#b4c8c3"/>',
        )
        .join('') +
      f
        .map(
          ([p, a, c], j) =>
            '<g transform="translate(' +
            ((p % 4) * 25 + 12.5) +
            ' ' +
            (Math.floor(p / 4) * 25 + 12.5) +
            ') rotate(' +
            90 * a +
            ')"><path fill="' +
            (c ? '#c14b18' : '#115390') +
            '" d="' +
            [
              'M0-10 10 3H4V9H-4V3H-10Z',
              'M0-10 10 8H-10Z',
              'M-6-10H9L4-4 9 2H-3V10H-6Z',
              'M0-10 9 3 0 8-9 3Z',
            ][j] +
            '"/>' +
            (c ? '<circle r="2" fill="white"/>' : '') +
            '</g>',
        )
        .join('') +
      '</svg>'
    )
  }
  let ans = [],
    opts = [4, 5].map((t) => {
      let f = frame(t),
        g = frame(t),
        h = frame(t)
      let j = r(l + 1)
      g[j][1] = (g[j][1] + 1) % 4
      h[r(l + 1)][2] ^= 1
      let a = mix([f, g, h], r)
      ans.push(abc[a.indexOf(f)])
      return a.map(draw)
    })
  let why =
    (alt
      ? 'Each shape travels one square horizontally and bounces at the ends. '
      : 'The arrow travels ' +
        (dir === 1 ? 'clockwise' : 'anticlockwise') +
        ' around the outer edge, ' +
        (acc ? 'in steps of 1, 2, 3, 4 and 5. ' : step + ' cell(s) at a time. ') +
        (l
          ? 'Inner shapes travel ' +
            (rot === 1 ? 'clockwise' : 'anticlockwise') +
            ' one cell per step. '
          : '')) +
    frame(0)
      .map(
        (v, j) =>
          ['Arrow', 'Triangle', 'Flag', 'Kite'][j] +
          ' ' +
          ['keeps its orientation', 'turns right', 'turns halfway', 'turns left'][(spin + j) % 4] +
          ' and ' +
          (l >= 2 || j ? 'alternates colour' : 'keeps its colour') +
          '.',
      )
      .join(' ')
  if (fresh)
    why =
      'Follow the ' +
      (i % 2 ? 'columns' : 'rows') +
      '. Bounce at each edge. ' +
      frame(0)
        .map(
          (v, j) =>
            ['Arrow', 'Triangle', 'Flag', 'Kite'][j] +
            ' moves ' +
            (j === 0 && l > 1 ? '1, 2, 3, 4 then 5' : speed[j]) +
            ' cell(s) per step.',
        )
        .join(' ') +
      ' ' +
      why.slice(why.indexOf('Arrow '))
  return {
    body:
      '<div class=frames>' +
      range(4)
        .map((t) => draw(frame(t)))
        .join('') +
      '</div>',
    ans,
    opts,
    q: 'Choose the next two matrices. A white dot marks orange.',
    why,
  }
}
function system(i, l) {
  let a = 2 + (i % 8),
    b = 2 + (Math.floor(i / 8) % 10),
    c = 1 + ((i * 7 + 3) % 10),
    d = a * 2,
    e = b + 2,
    r = a + b,
    m = a + c,
    ans = [a, b, c, d, e].slice(0, l + 2)
  let eq = [
    ['A + B = ' + r, 'B = ' + b],
    ['A + B = ' + r, 'C + A = ' + m, 'A + B + C = ' + (r + c)],
    ['A + B = ' + r, 'C + A = ' + m, 'D = 2 × A', 'B + D − C = ' + (b + d - c)],
    ['A × A = ' + a * a, 'B × A = ' + b * a, 'C + B = ' + (b + c), 'D ÷ 2 = A', 'E + C = ' + (e + c)],
  ][l]
  let why = [
    'Subtract B from the total. ' + r + ' − ' + b + ' = ' + a + '.',
    'Subtract the first equation from the third. C = ' +
      c +
      '. Then A = ' +
      m +
      ' − ' +
      c +
      ' = ' +
      a +
      ', and B = ' +
      r +
      ' − ' +
      a +
      '.',
    'Substitute B = ' +
      r +
      ' − A, C = ' +
      m +
      ' − A and D = 2A in the last equation. This gives ' +
      r +
      ' + 2A − ' +
      m +
      ' = ' +
      (b + d - c) +
      '. Hence A = ' +
      a +
      '. Substitute back for B, C and D.',
    'Only the positive square root works. A = ' +
      a +
      ', so B = ' +
      a * b +
      ' ÷ ' +
      a +
      '. Then C = ' +
      (b + c) +
      ' − ' +
      b +
      ', D = 2 × ' +
      a +
      ' and E = ' +
      (e + c) +
      ' − ' +
      c +
      '.',
  ][l]
  return {
    q: 'Find all values. Use integers from 1 to 20.',
    body: '<div class=stim><h3>' + eq.join('<br>') + '</h3></div>',
    ans: ans.map(String),
    why,
  }
}
for (let s = 0; s < 3; s++)
  for (let l = 0; l < 4; l++)
    for (let i = 0; i < 80; i++) {
      let x = s === 0 ? series(i, l) : s === 1 ? system(i, l) : core(2, latinSeeds[l][i])
      if (!s) {
        let j = 80
        while (bank[0].some((y) => y.body === x.body)) x = series(j++, l)
      }
      x.level = l
      bank[s].push(x)
    }
const fields = [
  'Mathematics',
  'Statistics',
  'Physics',
  'Chemistry',
  'Economics',
  'Environment',
  'Computer science',
  'Operations',
  'Social science',
  'Humanities',
]
function passage(f, v) {
  let list = [],
    r = rng(1731 + 829 * v + 317 * f),
    body
  function intro(title, desc, columns, rows) {
    body =
      '<div class=stim><div class=cap>' +
      fields[f] +
      ' · Case ' +
      (v + 1) +
      '</div><h3>' +
      title +
      '</h3>' +
      desc +
      '<table><thead><tr>' +
      columns.map((n) => '<th>' + n + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows.map((row) => '<tr>' + row.map((n) => '<td>' + n + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>'
  }
  function q(stem, ans, why, ...wrong) {
    let a = mix([ans, ...wrong].map(String), r)
    list.push({ body, q: stem, ans: [abc[a.indexOf(String(ans))]], opts: [a], why, field: f })
  }
  function n(stem, a, why, u = 1) {
    q(stem, a, why, a + u, a - u, a + 2 * u)
  }
  let k = 2 + v,
    h = k + 2
  if (f === 0) {
    intro(
      ['Harbour routes', 'Forest survey', 'Campus robots', 'Warehouse carts', 'Mapping a reef'][v],
      'A survey team works on a square grid. The two commands in the table specify displacements, not destinations. East and north are positive. A negative entry means motion west or south. The team can combine commands in any order. Repeating a command multiplies both of its components by the number of repetitions. Each grid unit spans 10 metres.\nThe controller records two different measurements. Its straight-line displacement is the length of the vector from the start to the finish. The energy meter instead counts the sum of the absolute horizontal and vertical distances in every command, even when a later command reverses part of the journey.',
      ['Command', 'East', 'North'],
      [
        ['P', h, -2],
        ['Q', -k, 5],
      ],
    )
    n(
      'Starting at the origin, what is the final east coordinate after P then Q?',
      2,
      'The east components partly cancel. ' + h + ' − ' + k + ' = 2.',
    )
    n(
      'How many metres north of the start does P then Q end?',
      30,
      'The north component is −2 + 5 = 3 units. Multiply by 10.',
      10,
    )
    n(
      'What is the east component in grid units of 2P + Q?',
      2 * h - k,
      'Double P before subtracting ' + k + '.',
    )
    n(
      'How many grid units does the energy meter count for P then Q?',
      h + k + 7,
      'Add the four magnitudes, ' + h + ' + 2 + ' + k + ' + 5.',
    )
    q(
      'Which change preserves the endpoint?',
      'Reverse the order of P and Q',
      'Component addition is commutative. Reversing a direction changes a component.',
      'Reverse P alone',
      'Omit Q',
      'Double both commands',
    )
    n(
      'How many P commands, paired with two Q commands, give zero net northward movement?',
      5,
      'Two Q commands add 10 northward units. Each P removes 2.',
    )
  }
  if (f === 1) {
    let a = 40 + v * 10
    intro(
      ['Device faults', 'Parcel checks', 'Archive matching', 'Quality screening', 'Sensor alerts'][v],
      'An audit checks all 1,000 records against a reference standard. The screening rule first marks a record positive or negative. A positive mark is a request for review, not a confirmed defect. The rows below show the reference classifications.\nSensitivity means the share of truly defective records that the screening rule marks positive. Precision uses a different denominator, all records marked positive. A false positive is a sound record marked positive. An error is either a false positive or a missed defect. Use this audit alone when calculating observed rates.',
      ['Reference', 'Positive', 'Negative'],
      [
        ['Defective', a, 100 - a],
        ['Sound', 100 - a, 800 + a],
      ],
    )
    n('How many records have a positive mark?', 100, 'Add both rows of the positive column.', 10)
    n('What is sensitivity in percent?', a, 'Of 100 actual defects, ' + a + ' were detected.', 5)
    n(
      'How many errors occurred?',
      200 - 2 * a,
      'There were ' + (100 - a) + ' errors in each direction.',
      10,
    )
    n(
      'What percentage of records are classified correctly?',
      80 + a / 5,
      'Divide the sum of both correct cells by 1,000, then multiply by 100.',
    )
    q(
      'Why do precision and sensitivity coincide here?',
      'The number marked positive equals the number defective',
      'The two fractions use the same numerator and equal denominators.',
      'The test is perfect',
      'Sound records are rare',
      'Both rates always coincide',
    )
    q(
      'The rule now marks ten more sound records positive and nothing else changes. What follows?',
      'Precision falls while sensitivity holds',
      'The positive denominator rises, while detection of defects is unchanged.',
      'Both rates rise',
      'Sensitivity falls',
      'Both rates stay fixed',
    )
  }
  if (f === 2) {
    let a = 10 * k
    intro(
      ['Reading lamp', 'Signal light', 'Inspection lamp', 'Workshop heater', 'Bench circuit'][v],
      'An ideal voltage source supplies a pair of identical resistors. In series their resistances add. In parallel, two identical resistors have half the resistance of one. Ignore wires and temperature effects. The supply maintains a constant voltage in both arrangements.\nFor a circuit of resistance R ohms at voltage V volts, total current in amperes is V/R. Power in watts equals voltage times total current. Energy in watt-hours equals power multiplied by time in hours. A safety fuse opens only if total current exceeds 1 ampere. Calculate the theoretical current before considering the fuse.',
      ['Voltage', 'Each resistor', 'Run time'],
      [[a + ' V', a + ' Ω', '2 h']],
    )
    n('Series resistance in ohms?', 2 * a, 'Add both equal resistances.', 10)
    q(
      'Series current in amperes?',
      '0.5',
      'Voltage divided by twice that same numerical resistance gives one half.',
      '1',
      '2',
      '4',
    )
    n('Series power in watts?', a / 2, 'Multiply ' + a + ' volts by half an ampere.', 5)
    n('Series energy in watt-hours?', a, 'Two hours at ' + a / 2 + ' W gives ' + a + ' Wh.', 5)
    n(
      'Parallel current before the fuse opens, in amperes?',
      2,
      'Parallel resistance is ' + a / 2 + ' ohms, so voltage divided by resistance is 2.',
    )
    q(
      'At fixed resistance, what happens to theoretical power if voltage doubles?',
      'It quadruples',
      'Current also doubles. Multiplying two doubled factors gives four times the power.',
      'It doubles',
      'It halves',
      'It stays constant',
    )
  }
  if (f === 3) {
    let a = 10 * k
    intro(
      [
        'Dye blending',
        'Salt standards',
        'Pigment dilution',
        'Sugar concentration',
        'Mineral solutions',
      ][v],
      'A technician combines two aqueous solutions containing the same dissolved material. Concentration is mass of solute divided by total solution volume, measured here in grams per litre. No material reacts or escapes. Assume volumes add exactly. Pure water contains no solute.\nA second process removes water by evaporation while leaving the solute behind. The controller stops when it reaches a specified total volume. Always start with the original two batches unless the question describes a change.',
      ['Batch', 'Litres', 'g/L'],
      [
        ['A', 2, a],
        ['B', 2, a + 20],
      ],
    )
    n('How many grams of solute are in A?', 2 * a, 'Concentration times volume gives mass.', 10)
    n(
      'What is the blended concentration in g/L?',
      a + 10,
      'Equal volumes give equal weights to the two concentrations.',
      5,
    )
    n(
      'How many grams are in the entire blend?',
      4 * (a + 10),
      'The four litres have ' + (a + 10) + ' grams each.',
      10,
    )
    n(
      'After adding four litres of pure water, what is the concentration in g/L?',
      (a + 10) / 2,
      'Doubling the volume at fixed mass halves concentration.',
      5,
    )
    q(
      'What happens when half the water volume of a very dilute blend is removed and total volume falls to exactly 2 L?',
      'Concentration doubles',
      'The solute mass stays constant and the total volume halves.',
      'Solute mass halves',
      'Concentration stays constant',
      'Concentration quadruples',
    )
    q(
      'If B contributes more volume than A, how does concentration compare with the equal-volume blend?',
      'Higher',
      'B has a higher concentration and receives greater weight.',
      'Lower',
      'Equal',
      'Always zero',
    )
  }
  if (f === 4) {
    let p = k * 10
    intro(
      ['Festival tickets', 'Rail fares', 'Book orders', 'Rental demand', 'Cinema pricing'][v],
      'A business conducts a pricing trial over two equally long weeks. The product, capacity and variable cost per unit remain unchanged. Revenue equals price multiplied by quantity sold. Contribution equals revenue minus total variable costs. Weekly fixed cost is €100. Operating profit is contribution less fixed cost. Variable cost per unit is €' +
        k +
        '.\nFor this exercise, calculate percentage changes against the first week. Define the magnitude of demand elasticity as the absolute percentage change in quantity divided by the absolute percentage change in price. A magnitude above one is called elastic.',
      ['Week', 'Price (€)', 'Units'],
      [
        ['First', p, 100],
        ['Second', p * 1.2, 75],
      ],
    )
    n('First-week revenue (€)?', 100 * p, 'Multiply the price by 100.', 100)
    n(
      'Second-week revenue (€)?',
      90 * p,
      'The new price is 120% of the old price and volume is 75%. Their product is 90%.',
      100,
    )
    n('What was the percentage drop in units?', 25, 'The decline was 25 of the original 100.', 5)
    q(
      'Which elasticity magnitude follows from the definition?',
      '1.25',
      'Divide 25% by 20%.',
      '0.8',
      '0.25',
      '2.5',
    )
    n(
      'First-week operating profit (€)?',
      900 * k - 100,
      'Deduct ' + 100 * k + ' in variable costs and €100 fixed cost from revenue.',
      100,
    )
    q(
      'Which claim requires evidence beyond the table?',
      'The higher price caused the entire decline',
      'Other weekly factors may influence sales. The table establishes the observed changes alone.',
      'Fewer units sold in week two',
      'The second price was higher',
      'Revenue fell',
    )
  }
  if (f === 5) {
    let a = k * 100
    intro(
      [
        'Wetland balance',
        'Forest restoration',
        'Coastal reserve',
        'Prairie survey',
        'Urban tree cover',
      ][v],
      'A reserve estimates its stored carbon at the start of a year. New growth adds carbon and decay releases carbon. Both flows in the table are annual totals in tonnes of carbon, not percentages. Ignore transfers across boundaries unless a question specifies them. A reserve is a net sink during a year if its stock increases.\nThe team also compares alternative scenarios. A percentage reduction in releases acts on decay alone. Growth remains unchanged unless stated. Future projections here hold both annual flows fixed, so no compounding is involved.',
      ['Opening stock', 'Growth', 'Decay'],
      [[a, 60, 40]],
    )
    n('Net annual change in tonnes?', 20, 'Subtract decay from growth.', 10)
    n('Closing stock?', a + 20, 'Add the net change to the opening stock.', 20)
    n('Stock after three identical years?', a + 60, 'Add 3 × 20 to the initial stock.', 20)
    n(
      'If decay falls by 25%, what is the new annual increase?',
      30,
      'Decay falls to 30, leaving 60 − 30.',
      5,
    )
    q(
      'Which change would make the reserve a net source?',
      'Growth drops to 35 with decay unchanged',
      'Growth of 35 is less than the release of 40.',
      'Decay falls to 35',
      'Growth doubles',
      'Growth and decay both equal 60',
    )
    q(
      'Which assumption is essential to the three-year projection?',
      'Annual net additions stay constant',
      'The linear projection adds the same amount every year.',
      'Decay stops',
      'Initial stock doubles',
      'Growth compounds at 20%',
    )
  }
  if (f === 6) {
    let a = 8 * 2 ** v
    intro(
      ['Packet lookup', 'Searching catalogues', 'Indexing images', 'Tracing logs', 'Sorting requests'][
        v
      ],
      'A lookup service accepts collections whose sizes are powers of two. A scan examines one entry at a time and can require N inspections. A split search first halves the remaining candidate count, then continues halving until a single candidate remains. Count one step per halving and no extra step for the final candidate.\nA sorted index is required for split search. Building it costs N operations once. A scan needs no index. Treat one inspection, one halving and one build operation as having equal cost. Reuse the index across requests.',
      ['Entries N', 'Queries'],
      [[a, 4]],
    )
    n('Worst-case inspections in one scan?', a, 'A match at the last position requires all entries.', 2)
    n('Candidates left after two halvings?', a / 4, 'Divide by two twice.')
    n('Halvings to reach one candidate?', 3 + v, 'The collection size is 2 raised to ' + (3 + v) + '.')
    n(
      'Total cost of building once and running four split searches?',
      a + 4 * (3 + v),
      'Add ' + a + ' build operations to four searches of ' + (3 + v) + ' steps.',
      4,
    )
    q(
      'If N doubles, how does the halving count change?',
      'It rises by one',
      'One extra halving brings the doubled input back to N.',
      'It doubles',
      'It falls by one',
      'It stays constant',
    )
    q(
      'What makes repeated use cheaper per query?',
      'Sharing the build cost across more queries',
      'The search cost is fixed at a given N, but the initial cost is shared.',
      'The list shrinks permanently',
      'Scanning becomes impossible',
      'The index costs nothing to build',
    )
  }
  if (f === 7) {
    let a = 10 * k
    intro(
      ['Packing line', 'Print shop', 'Bicycle assembly', 'Order fulfilment', 'Recycling plant'][v],
      'Each finished unit must pass through preparation and inspection in that order. The stations operate simultaneously on different units. Assume steady operation, ample work in progress and no losses. Daily demand is always above capacity. The slower station determines sustainable throughput.\nA manager can add a parallel inspection station with the same rate as the existing one. Parallel stations add their rates. Preparation remains a single station. Ignore setup time and end-of-day effects.',
      ['Preparation/h', 'Inspection/h', 'Hours'],
      [[a + 10, a, 6]],
    )
    n('Current units per hour?', a, 'Inspection is the slower stage.', 5)
    n('Current units per day?', 6 * a, 'Multiply the bottleneck rate by 6.', 10)
    n(
      'Combined inspection rate after expansion?',
      2 * a,
      'Two identical inspection stations double their combined capacity.',
      10,
    )
    n('New line throughput per hour?', a + 10, 'Preparation is now slower than combined inspection.', 5)
    n('Extra daily units after expansion?', 60, 'Capacity rises by 10 per hour over six hours.', 10)
    q(
      'Which change alone increases output before expansion?',
      'Raise inspection capacity by five per hour',
      'Preparation has room for ten more units each hour.',
      'Raise preparation capacity only',
      'Increase demand only',
      'Add waiting space only',
    )
  }
  if (f === 8) {
    let a = 40 + v * 10
    intro(
      [
        'Commuter survey',
        'Student feedback',
        'Library access',
        'Neighbourhood trust',
        'Workplace preferences',
      ][v],
      'A survey team invites equal numbers from two districts. Responses are voluntary. The target population is evenly divided between the districts. In each district the table gives the number invited, the number responding and the number of respondents supporting a proposal.\nThe pooled estimate uses the fraction supporting among all respondents. A second estimator gives equal weight to the two district support percentages. It assumes respondents within each district represent everyone in that district. No random assignment took place.',
      ['District', 'Invited', 'Replied', 'Support'],
      [
        ['West', 200, 100, a],
        ['East', 200, 50, 20],
      ],
    )
    n('Overall number of responses?', 150, 'Sum 100 and 50.', 10)
    n('East response rate in percent?', 25, 'Divide 50 by 200 and multiply by 100.', 5)
    n(
      'East support among respondents in percent?',
      40,
      '20 of 50 respondents supported the proposal.',
      5,
    )
    n('Equal-weight support estimate in percent?', (a + 40) / 2, 'Average ' + a + '% and 40%.', 5)
    q(
      'Which district has greater influence in the pooled estimator?',
      'West',
      'West contributes two thirds of responses.',
      'East',
      'Both equally',
      'Neither contributes',
    )
    q(
      'What bias could remain after weighting?',
      'Supporters may be more likely to reply within each district',
      'Weighting district totals cannot fix self-selection inside a district.',
      'The two districts receive equal weight',
      'Each district was invited',
      'All replies were counted',
    )
  }
  if (f === 9) {
    let name = [
        'a public garden',
        'a night school',
        'a ferry route',
        'an art gallery',
        'a reading room',
      ][v],
      year = 1900 + v * 10
    intro(
      'Reading the archive',
      'A historian is assessing a claim that opening ' +
        name +
        ' increased local participation in cultural events. The archive records event visits, not unique visitors. The population grew between the two years. A separate festival began in the later year.\nA contemporary committee report credits the new facility. Its authors also raised funds for the project. A memoir written decades later recalls crowded events. These sources document perspectives. A causal claim must also consider rival explanations, and a claim about participation per resident must account for population size.',
      ['Year', 'Visits', 'Residents'],
      [
        [year, 600, 1000],
        [year + 1, 900, 1500],
      ],
    )
    n('How many additional visits were recorded?', 300, 'Subtract 600 from 900.', 100)
    q(
      'How did visits per resident change?',
      'They stayed at 0.6',
      '600/1000 and 900/1500 are equal.',
      'They doubled',
      'They fell to 0.4',
      'They rose to 0.9',
    )
    q(
      'Why is the number of distinct visitors uncertain?',
      'One person may attend repeatedly',
      'The records count visits, so repeat visits cannot be separated.',
      'The population is unknown',
      'The years are identical',
      'No visits were recorded',
    )
    q(
      'What is the clearest competing explanation for the rise?',
      'The new festival',
      'It began in the same year and could also attract visits.',
      'The later memoir',
      'The earlier year label',
      'The table layout',
    )
    q(
      'How should the committee report be used?',
      'Compare its claim with independent evidence',
      'Its fundraising role may affect its interpretation. That does not prove the account false.',
      'Treat it as proof',
      'Discard it as certainly false',
      'Assume it counts unique visitors',
    )
    q(
      'Which conclusion is best supported?',
      'Total visits increased while causation remains uncertain',
      'The totals establish a trend. Population changes and the festival complicate attribution.',
      'The facility caused all additional visits',
      'Every resident attended',
      'Participation per resident doubled',
    )
  }
  return list
}
for (let v = 0; v < 5; v++) for (let f = 0; f < 10; f++) bank[3].push(...passage(f, v))
