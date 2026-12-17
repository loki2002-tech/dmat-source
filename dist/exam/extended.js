// Legacy IDs stay unchanged. New academic cases begin at 3-480.
const formLetters = 'ABCDEFGHIJ'
const formNames = [
  'Foundation mix',
  'Intermediate and advanced',
  'Advanced and stretch',
  'Transfer practice',
  'Reading data',
  'Multi-step reasoning',
  'Comparing models',
  'Applied analysis',
  'Advanced rehearsal',
  'Stretch rehearsal',
]
const caseNames = [
  'Grid transformations',
  'Risk and screening',
  'Energy efficiency',
  'Reaction yield',
  'Break-even decisions',
  'Resource budgets',
  'Storage and compression',
  'Batch scheduling',
  'Response weighting',
  'Archive evidence',
]
function extendedCase(f, v) {
  const out = [],
    r = rng(4353 + v * 9137 + f * 611),
    k = v + 2,
    site = ['Alder', 'Birch', 'Cedar', 'Elm', 'Hazel', 'Linden', 'Willow'][v]
  let body
  function intro(text, headers, rows, unit, values) {
    const peak = Math.max(...values)
    body =
      '<div class="stim wideCase"><div class=cap>' +
      fields[f] +
      ' · ' +
      site +
      '</div><h3>' +
      caseNames[f] +
      '</h3>' +
      text +
      '<table><tr>' +
      headers.map((h) => '<th>' + h + '</th>').join('') +
      '</tr>' +
      rows.map((row) => '<tr>' + row.map((x) => '<td>' + x + '</td>').join('') + '</tr>').join('') +
      '</table><div class="chart"><b>' +
      unit +
      '</b>' +
      values
        .map(
          (n, i) =>
            '<div class=chartrow><span>' +
            rows[i][0] +
            '</span><div><i style="width:' +
            (100 * n) / peak +
            '%"></i></div><b>' +
            n +
            '</b></div>',
        )
        .join('') +
      '</div></div>'
  }
  function q(stem, a, why, ...pairs) {
    let choices = mix([[a, why], ...pairs], r)
    out.push({
      body,
      field: f,
      q: stem,
      opts: [choices.map((c) => String(c[0]))],
      ans: [abc[choices.findIndex((c) => c[0] === a)]],
      why,
      feedback: choices.map((c) => c[1]),
    })
  }
  function n(stem, a, why, step = 1) {
    let wrong = [a + step, a - step, a + 2 * step]
    q(
      stem,
      a,
      why,
      ...wrong.map((b) => [
        b,
        'This is ' + Math.abs(a - b) + ' ' + (b > a ? 'above' : 'below') + ' the result. ' + why,
      ]),
    )
  }
  if (f === 0) {
    intro(
      'A map is drawn on an east–north coordinate grid. A surveying team first turns each point a quarter-turn anticlockwise about the origin. It then shifts the entire map east by ' +
        k +
        ' units and north by 2 units. A turn changes (x, y) into (−y, x). The shift is applied only after that turn. All distances use the same unit. The table shows original points.\nA second map maker proposes reversing the two operations. Use a single original point to test the proposal. A translation adds the same amount to the corresponding coordinate of every point.',
      ['Point', 'East', 'North'],
      [
        ['P', k + 2, 1],
        ['Q', k + 5, 5],
      ],
      'Original east coordinate',
      [k + 2, k + 5],
    )
    n(
      'What is the final east coordinate of P?',
      k - 1,
      'The new east component before translation is −1. Add ' + k + '.',
    )
    n(
      'What is the final north coordinate of Q?',
      k + 7,
      'The original east value becomes north, then gains 2.',
    )
    n('Final east coordinate of Q minus that of P?', -4, 'The translation cancels. Compute −5 − (−1).')
    n(
      'If P is shifted first and then rotated, what is its final east coordinate?',
      -3,
      'Its shifted north component is 1 + 2. Negate that after rotating.',
    )
    n(
      'How many units apart are P and Q on the original grid?',
      5,
      'The component gaps are 3 and 4. Their squared sum is 25, so distance is 5.',
    )
    q(
      'What remains unchanged under both transformations?',
      'Distance between P and Q',
      'A rigid turn and common shift preserve lengths.',
      ['East coordinate of P', 'It changes from ' + (k + 2) + ' to ' + (k - 1) + '.'],
      ['North coordinate of Q', 'The new value is ' + (k + 7) + ', not 5.'],
      ['Direction of the line from P to Q', 'A quarter-turn changes its direction.'],
    )
  }
  if (f === 1) {
    let a = k * 10
    intro(
      'A laboratory uses two reviewers for separate sets of records. The audit table counts flags against confirmed defects. A true positive is a flagged record that really is defective. A false positive is a sound record that is flagged. Some defects may escape detection.\nPrecision is true positives divided by all flags. Recall is true positives divided by all actual defects. For pooled rates, combine counts before dividing. A review costs €3 per flagged record, even if the record later turns out to be sound.',
      ['Team', 'Flags', 'True positives', 'Defects'],
      [
        ['A', a, a / 2, a],
        ['B', 40, 30, 50],
      ],
      'Records flagged',
      [a, 40],
    )
    n('False positives for A?', a / 2, 'Subtract ' + a / 2 + ' true positives from ' + a + ' flags.', 5)
    n('Recall of B in percent?', 60, 'Use actual defects as the base. 30/50 = 0.6.', 10)
    n('Precision of B in percent?', 75, 'Use flags as the base. 30/40 = 0.75.', 5)
    n(
      'Combined number of missed defects?',
      a / 2 + 20,
      'A misses ' + a / 2 + ' defects. B misses 50 − 30 = 20.',
      5,
    )
    n('Cost to review every flag in euros?', 3 * (a + 40), 'Add flags and multiply by €3.', 15)
    q(
      'If A flags ten more sound records only, what changes?',
      'Precision falls, recall stays fixed',
      'The numerator stays fixed and only the number of flags grows.',
      ['Both improve', 'No new defect was detected.'],
      ['Recall falls', 'The actual defect count did not change.'],
      ['Neither changes', 'Ten extra flags change the denominator of precision.'],
    )
  }
  if (f === 2) {
    let p = 100 * k
    intro(
      'An engineering team compares two motors that operate for the same number of hours. Input power is the electrical energy used per unit time. Useful output power equals input power multiplied by efficiency expressed as a fraction. The difference between input and useful output becomes heat.\nPower is measured in watts. Multiplying watts by hours gives watt-hours of energy. Each motor operates for 5 hours at its listed constant input. The budget counts all electrical input, including wasted heat. Ignore start-up losses.',
      ['Motor', 'Input W', 'Efficiency'],
      [
        ['A', p, '80%'],
        ['B', p + 100, '60%'],
      ],
      'Electrical input in watts',
      [p, p + 100],
    )
    n('Useful power from A, in W?', 80 * k, 'Multiply ' + p + ' by 0.8.', 20)
    n('Heat loss from B, in W?', 40 * (k + 1), 'The unused fraction of input is 40%.', 20)
    n('Input energy used by A in Wh?', 5 * p, 'Multiply electrical power by 5 hours.', 100)
    n('Extra input energy used by B in Wh?', 500, 'The power difference is 100 W over 5 hours.', 100)
    n(
      'If efficiency of A rises to 90%, how many extra watts become useful?',
      10 * k,
      'Multiply input by the 0.10 increase in efficiency.',
      10,
    )
    q(
      'At fixed input power and efficiency, doubling run time has what effect?',
      'Output energy doubles',
      'Energy equals power times elapsed time.',
      ['Power doubles', 'The power setting stays constant.'],
      ['Efficiency halves', 'The useful fraction is fixed.'],
      ['Heat energy is unchanged', 'A nonzero heat rate accumulates over twice as long.'],
    )
  }
  if (f === 3) {
    let a = 20 * k
    intro(
      'A factory converts a feedstock into a saleable material. Under ideal conditions every 2 kg of feedstock yields 1 kg of product. The percentage yield is the actual product mass divided by this ideal product mass, multiplied by 100. Unconverted material is neither sold nor recycled.\nTwo trials run independently. A combined percentage yield must use the combined ideal mass as its denominator. When comparing costs, count the same €2 per kg of feedstock in both trials. Ignore all other costs.',
      ['Trial', 'Feed kg', 'Product kg'],
      [
        ['A', a, 8 * k],
        ['B', 40, 12],
      ],
      'Product in kg',
      [8 * k, 12],
    )
    n(
      'Ideal output for trial A in kg?',
      10 * k,
      'Two kilograms of feed give one of product. Halve the feed mass.',
      5,
    )
    n(
      'Actual yield of A in percent?',
      80,
      'Divide ' + 8 * k + ' by ' + 10 * k + ' and multiply by 100.',
      5,
    )
    n('Actual yield of B in percent?', 60, 'The ideal is 20 kg. Actual output is 12 kg.', 10)
    n(
      'Combined shortfall from ideal output in kg?',
      2 * k + 8,
      'Add the deficits of ' + 2 * k + ' kg and 8 kg.',
    )
    n('Feed cost for trial A in euros?', 40 * k, 'Multiply the input mass by €2.', 20)
    q(
      'Which change doubles product output for A?',
      'Double feed at the same yield',
      'The ideal mass doubles and the fraction retained is fixed.',
      ['Double the cost of feed', 'Price does not affect the mass formula.'],
      ['Raise yield to 100%', 'Raising 80% to 100% multiplies output by 1.25.'],
      ['Halve feed at the same yield', 'That halves product mass.'],
    )
  }
  if (f === 4) {
    let a = k * 100
    intro(
      'A workshop must choose between two contracts before it knows the exact order volume. Fixed costs apply once per month. Variable costs apply to each item produced. All items produced are sold for €15 each. There are no taxes, inventory costs or capacity limits.\nTotal cost equals fixed cost plus variable cost times volume. Operating profit equals sales revenue minus total cost. A break-even volume is the number of units at which profit is zero. The crossover volume is where both contracts cost the same.',
      ['Plan', 'Fixed €', 'Per unit €'],
      [
        ['A', a, 5],
        ['B', a + 200, 3],
      ],
      'Monthly fixed costs in euros',
      [a, a + 200],
    )
    n('Contribution per unit on plan A in euros?', 10, 'Subtract €5 variable cost from the €15 price.')
    n('Break-even units for A?', 10 * k, 'Divide the fixed cost by €10 contribution per unit.', 5)
    n('Crossover volume in units?', 100, 'Plan B adds €200 fixed cost but saves €2 per unit.', 10)
    n(
      'Profit under A for 120 units in euros?',
      1200 - a,
      'Multiply 120 by the contribution of €10 and subtract fixed cost.',
      100,
    )
    n(
      'How much cheaper is B at 150 units in euros?',
      100,
      'Variable savings are €300. Subtract €200 extra fixed cost.',
      20,
    )
    q(
      'Both plans face the same fall in selling price. What stays fixed?',
      'Crossover volume',
      'It compares costs alone.',
      ['Profit at 120 units', 'Revenue changes at fixed volume.'],
      ['Contribution per unit', 'Contribution includes the selling price.'],
      ['Sales revenue at 100 units', 'Revenue equals price times volume.'],
    )
  }
  if (f === 5) {
    let a = 50 * k
    intro(
      'A district stores rainwater in two tanks. The opening volume is measured before the first day. Every day each tank gains the listed inflow and releases 30 litres for use. Transfers between tanks are allowed and cause no losses. They do not count as new inflow to the district.\nTreat inflows and releases as constant. Both tanks have ample capacity, so there is no overflow. Unless a question specifies a transfer, each tank operates alone. A daily surplus is inflow minus release.',
      ['Tank', 'Opening L', 'Inflow L/day'],
      [
        ['East', a, 50],
        ['West', 200, 20],
      ],
      'Opening litres',
      [a, 200],
    )
    n('Daily surplus of the east tank in litres?', 20, '50 enter and 30 leave.', 5)
    n('West tank volume after five days in litres?', 150, 'West loses 10 litres each day.', 10)
    n(
      'East tank volume after five days in litres?',
      a + 100,
      'Add five daily increases of 20 litres.',
      20,
    )
    n(
      'District total after three days in litres?',
      a + 230,
      'Start at ' + (a + 200) + ' litres and add a net 10 per day.',
      10,
    )
    n(
      'How much must be transferred east to west daily to hold the west volume constant?',
      10,
      'The transfer must replace the 10-litre daily deficit.',
      5,
    )
    q(
      'What happens to total storage immediately after a lossless internal transfer?',
      'It stays constant',
      'The gain at one tank equals the loss at the other.',
      ['It rises by the transfer', 'This counts the same water twice.'],
      ['It falls by the transfer', 'The receiving tank keeps the water.'],
      ['It doubles', 'No external inflow is involved.'],
    )
  }
  if (f === 6) {
    let a = k * 40
    intro(
      'A research team sends a file to a remote archive. It can send the original file or choose one of two compression methods. The table gives the size after compression for an original file of ' +
        a +
        ' MB. Upload speed is constant at 10 MB per second. Compression must finish before upload begins.\nTotal time equals processing time plus compressed size divided by upload speed. Sending the original file requires no processing. Ignore network delay and data overhead. A server may reuse an already compressed file when sending it again.',
      ['Method', 'Size MB', 'Processing s'],
      [
        ['A', 20 * k, 2],
        ['B', 10 * k, 6],
      ],
      'Compressed size in MB',
      [20 * k, 10 * k],
    )
    n('Seconds to upload the original file?', 4 * k, 'Divide ' + a + ' MB by 10 MB per second.')
    n('Total seconds using A?', 2 * k + 2, 'Add 2 seconds to the transfer time.')
    n('Total seconds using B?', k + 6, 'Add 6 seconds to the transfer time.')
    n(
      'Percentage of original bytes removed by B?',
      75,
      'B retains one quarter of the original, removing three quarters.',
      5,
    )
    n(
      'Time in seconds for a second upload of the already compressed A file?',
      2 * k,
      'Processing is complete. Only the upload remains.',
    )
    q(
      'If upload speed doubles, which part is unchanged?',
      'Processing time',
      'Compression happens before transmission.',
      ['Transfer time', 'The same file now takes half as long to transfer.'],
      ['Total time', 'Transfer is a positive part of total time.'],
      ['Time to upload the original', 'The original also uses the faster link.'],
    )
  }
  if (f === 7) {
    let a = k * 20
    intro(
      'A print centre completes one batch at a time. It needs a setup period before each batch and a fixed number of minutes for each printed item. Setup occurs even for the first batch. It cannot overlap with printing or with another setup. There is no cleanup time.\nThe order contains ' +
        a +
        ' items. Compare plans for one batch unless a question specifies another batch count. Splitting the same order changes total setup time, but it does not change total printing time. All units must be completed.',
      ['Plan', 'Setup min', 'Min/item'],
      [
        ['A', 20, 2],
        ['B', 60, 1],
      ],
      'Setup minutes',
      [20, 60],
    )
    n(
      'How many minutes does one batch under A require?',
      20 + 2 * a,
      'Add 20 setup minutes to twice the item count.',
      10,
    )
    n(
      'How many minutes does one batch under B require?',
      60 + a,
      'Each item needs one minute after the 60-minute setup.',
      10,
    )
    n(
      'How many additional minutes does A require when split into four batches instead of one?',
      60,
      'Three extra setups cost 3 × 20 minutes.',
      10,
    )
    n(
      'At what order size do both plans take the same time for one batch?',
      40,
      'B adds 40 setup minutes but saves one minute per item.',
      10,
    )
    n(
      'Total minutes for B if this order is split into two equal batches?',
      120 + a,
      'Two setups cost 120 minutes. The printing time is unchanged.',
      20,
    )
    q(
      'Which change alone shortens one batch under A?',
      'Reducing setup time',
      'Setup is a positive term in total time.',
      ['Adding a setup', 'Extra setup increases time.'],
      ['Doubling the order', 'Each extra unit requires time.'],
      ['Renaming the batch', 'The timing inputs stay fixed.'],
    )
  }
  if (f === 8) {
    let a = k * 10
    intro(
      'An institution wants to estimate support for weekend opening. Its population consists of 75% daytime students and 25% evening students. The survey deliberately includes the same number of responses from both groups. Respondents can answer yes or no. There are no missing answers.\nThe unweighted rate counts all responses equally. The population-weighted estimate multiplies each group rate by its share of the population, then adds the results. This correction assumes respondents fairly represent their own groups.',
      ['Group', 'Replies', 'Yes'],
      [
        ['Day', 100, a],
        ['Evening', 100, a + 20],
      ],
      'Yes responses',
      [a, a + 20],
    )
    n('Total yes responses?', 2 * a + 20, 'Add the yes counts.', 10)
    n(
      'Unweighted support in percent?',
      a + 10,
      'The sample has two equally sized groups. Average their rates.',
      5,
    )
    n(
      'Population-weighted support in percent?',
      a + 5,
      'Start with the daytime rate and add one quarter of the 20-point excess.',
      5,
    )
    n(
      'By how many percentage points does the unweighted estimate exceed the weighted estimate?',
      5,
      'The sample overweights the more supportive evening group by 25 percentage points. Multiply 0.25 by 20.',
    )
    n(
      'Expected yes count among 400 students at the weighted rate?',
      4 * (a + 5),
      'Multiply the percentage by four for a population of 400.',
      20,
    )
    q(
      'Which limitation remains after weighting?',
      'Respondents may differ from nonrespondents within each group',
      'Adjusting group proportions does not remove within-group self-selection.',
      ['Evening students are excluded', 'They receive a 25% weight.'],
      ['There are no daytime responses', 'The table records 100.'],
      ['Both groups must have identical opinions', 'The method allows different support rates.'],
    )
  }
  if (f === 9) {
    let a = k * 100
    intro(
      'An archive publishes a public collection in two stages. The first release is a catalogue and the second adds searchable scans. Editors claim that searches became easier because scan access increased. A separate publicity campaign began on the same day as the second release.\nThe archive records sessions and successful searches, with at most one success per session. Visitors may start multiple sessions. The logs contain no visitor identifiers. Success rate means successful sessions divided by total sessions. Assess only what these records can support.',
      ['Release', 'Sessions', 'Successes'],
      [
        ['First', a, 50 * k],
        ['Second', 2 * a, 120 * k],
      ],
      'Successful sessions',
      [50 * k, 120 * k],
    )
    n(
      'What was the first success rate in percent?',
      50,
      'Half of the sessions ended in a successful search.',
      10,
    )
    n(
      'What was the second success rate in percent?',
      60,
      'Divide ' + 120 * k + ' by ' + 2 * a + ' and multiply by 100.',
      10,
    )
    n(
      'How many more successful sessions were recorded?',
      70 * k,
      'Subtract the first count from the second.',
      10,
    )
    n(
      'What was the relative increase in success rate, as a percent?',
      20,
      'The gain is 10 points against an initial rate of 50%. Divide 10 by 50.',
      5,
    )
    q(
      'Which conclusion is justified?',
      'Success per session rose',
      'It rose from 50% to 60%.',
      ['Unique visitors doubled', 'The logs cannot identify visitors.'],
      ['All users found the scans easier', 'There is no individual experience measure.'],
      ['Every session was successful', 'Only 60% succeeded in the second release.'],
    )
    q(
      'What is a competing explanation for higher session volume?',
      'The simultaneous publicity campaign',
      'The campaign could attract visits independently of the scans.',
      ['The number of rows in the table', 'Formatting cannot cause visits.'],
      ['The definition of success changed', 'The same definition applies to both releases.'],
      [
        'One success was counted twice per session',
        'The rules preclude double counting within a session.',
      ],
    )
  }
  return out
}
for (let v = 0; v < 7; v++) for (let f = 0; f < 10; f++) bank[3].push(...extendedCase(f, v))
const generated = new Map()
function newTask(s, id) {
  const key = s + '-' + id
  if (generated.has(key)) return generated.get(key)
  let l = id % 4,
    seed = Math.floor(id / 4),
    r = rng(100003 + seed * 17 + l * 991),
    x
  if (s === 0) x = series(seed, l, true)
  if (s === 1) {
    let a = 2 + r(8),
      b = 2 + r(14),
      c = 1 + r(12),
      d = 1 + r(10),
      e = 1 + r(16),
      m = 2 + r(3),
      u = a + b,
      p = m * a + b
    let lines = ['A + B = ' + u, m + ' × A + B = ' + p],
      ans = [a, b]
    let why =
      'Subtract line 1 from line 2. ' +
      (m - 1) +
      ' × A = ' +
      (p - u) +
      ', so A = ' +
      a +
      '. Subtract A from ' +
      u +
      ' to get B = ' +
      b +
      '.'
    if (l) {
      lines.push('C + B = ' + (b + c))
      ans.push(c)
      why += ' Take B away from ' + (b + c) + ' to obtain C.'
    }
    if (l >= 2) {
      lines.push('C × D = ' + c * d)
      ans.push(d)
      why += ' Divide ' + c * d + ' by C to get D.'
    }
    if (l === 3) {
      lines.push('E + D − A = ' + (e + d - a))
      ans.push(e)
      why += ' Add A to the final right-hand side, then subtract D.'
    }
    x = {
      body: '<div class=stim><h3>' + lines.join('<br>') + '</h3></div>',
      q: 'Solve the system using integers from 1 to 20.',
      ans: ans.map(String),
      why,
    }
  }
  if (s === 2) x = core(2, 20 * (seed % 100000) + 5 * l + r(5))
  x.level = l
  generated.set(key, x)
  return x
}
const reserved = [[], [], []]
for (let s = 0; s < 3; s++) {
  let used = new Set(bank[s].map((x) => x.body))
  for (let n = 0; reserved[s].length < 140 && n < 3000; n++) {
    let j = reserved[s].length,
      l = Math.min(3, 1 + Math.floor(j / 50) + (j % 4 === 0 ? 1 : 0)),
      id = 10000 + 4 * n + l,
      x = newTask(s, id)
    if (used.has(x.body)) continue
    used.add(x.body)
    reserved[s].push(s + '-' + id)
  }
}
function nextLevel(s) {
  let history = data.history.filter((h) => h.items.some((id) => +id[0] === s)).slice(0, 3)
  let items = history.flatMap((h) =>
    h.items.filter((id) => +id[0] === s).map((id) => [correct(get(id), h.res[id]), h.spent?.[id] || 0]),
  )
  if (!items.length) return 0
  let ratio = items.filter(([ok]) => ok).length / items.length
  let onTime = items.filter(([ok, t]) => ok && t && t <= 75000).length / items.length
  return ratio < 0.55 ? 0 : ratio < 0.75 ? 1 : onTime >= 0.85 ? 3 : 2
}
function fresh(s, l = nextLevel(s), timedMode = false) {
  const seen = new Set(
      [...Object.keys(data.counts), ...reserved[s]]
        .filter((id) => +id[0] === s)
        .map((id) => get(id).body),
    ),
    items = []
  let seed = data.cursor?.[s] || 15000
  for (let n = 0; items.length < 10 && n < 120; n++) {
    let id = 4 * seed++ + l,
      x = newTask(s, id)
    if (seen.has(x.body) && n < 100) continue
    items.push(s + '-' + id)
    seen.add(x.body)
  }
  data.cursor ??= {}
  data.cursor[s] = seed
  start('Fresh ' + names[s] + ' · ' + tiers[l], [part(items, timedMode ? 12.5 : 0)])
}
function adaptiveMenu() {
  return (
    '<h2>Fresh Core practice</h2><p>Each set builds ten tasks. Your last three sessions in a section guide its level. Try a timed set to measure speed. Rules and patterns can recur.</p><div class=box>' +
    range(3)
      .map(
        (s) =>
          '<div class="row wrap task"><div><b>' +
          names[s] +
          '</b><br><small>Suggested · ' +
          tiers[nextLevel(s)] +
          '</small></div><div>' +
          btn('Learn', 'fresh(' + s + ')') +
          btn('Timed', 'fresh(' + s + ',undefined,true)', 'primary') +
          '</div></div>',
      )
      .join('') +
    '</div>'
  )
}
function saveItem(id) {
  data.book ??= {}
  data.book[id] = !data.book[id]
  save()
  let el = document.getElementById('pin' + id)
  if (el) el.textContent = data.book[id] ? '★ Saved' : '☆ Save'
}
function pin(id) {
  return (
    '<button class=soft id="pin' +
    id +
    '" onclick="saveItem(\'' +
    id +
    '\')">' +
    (data.book?.[id] ? '★ Saved' : '☆ Save') +
    '</button>'
  )
}
function savedItems() {
  return Object.keys(data.book || {}).filter((id) => data.book[id])
}
function bookmarks() {
  let ids = savedItems()
  return (
    '<details><summary>Bookmarks · ' +
    ids.length +
    '</summary>' +
    (ids.length
      ? btn('Practise saved questions', "start('Bookmarks',[part(savedItems(),0)])", 'primary') +
        ids
          .map(
            (id) =>
              '<div class="row task"><span>' +
              (names[id[0]] || 'Mental arithmetic') +
              ' #' +
              (+id.split('-')[1] + 1) +
              '</span>' +
              pin(id) +
              '</div>',
          )
          .join('')
      : '<p>Use ☆ Save in a session or answer review to keep a question here.</p>') +
    '</details>'
  )
}
function recentReport() {
  const results = data.history
    .filter((h) => h.name.startsWith('Mock ') && h.items.length === 120)
    .slice(0, 5)
  let stats = range(4).map((s) => {
    let target = [90, 90, 95, 85][s],
      pace = [65, 70, 55, 80][s],
      rows = []
    for (let h of data.history)
      for (let id of h.items)
        if (+id[0] === s && h.spent?.[id] > 0 && rows.length < 40)
          rows.push([correct(get(id), h.res[id]), h.spent[id]])
    let rate = rows.length ? Math.round((100 * rows.filter(([ok]) => ok).length) / rows.length) : 0,
      avg = rows.length ? Math.round(rows.reduce((a, b) => a + b[1], 0) / 1000 / rows.length) : 0
    return {
      target,
      pace,
      rate,
      avg,
      n: rows.length,
      met: rows.length >= 10 && rate >= target && avg <= pace,
    }
  })
  return (
    '<h2>Training progress</h2><div class=box><div class=cap>' +
    stats.filter((x) => x.met).length +
    ' of 4 personal goals met</div><p class=muted>Up to 40 recently timed answers per area, including drills. At least ten measured attempts are needed. Skipped tasks without recorded time are excluded. This is a practice indicator only.</p>' +
    stats
      .map(
        ({ target, pace, rate, avg, n, met }, s) =>
          '<div class="row wrap task"><div><b>' +
          names[s] +
          '</b><br><small>Goal ' +
          target +
          '% · ' +
          pace +
          ' s or faster</small></div><div>' +
          (n ? rate + '% · ' + avg + ' s avg' : 'No timing yet') +
          '<br><small>' +
          (met
            ? 'Goal met'
            : n < 10
              ? n + ' / 10 measured'
              : rate < target
                ? 'Review errors'
                : 'Work on speed') +
          '</small></div>' +
          btn('Practise', s === 3 ? 'caseSet(' + weakest(true) + ',0,true)' : 'fresh(' + s + ')') +
          '</div>',
      )
      .join('') +
    (results.length
      ? '<h3 class=gap>Recent mock scores</h3>' +
        results
          .map(
            (h) =>
              '<div class="row gap"><b>' +
              h.name +
              '</b><span>' +
              h.date +
              '</span><b>' +
              h.score +
              ' / 120</b></div><div class=bar><div style="width:' +
              (100 * h.score) / 120 +
              '%"></div></div>',
          )
          .join('')
      : '') +
    '</div>'
  )
}
function deeper(id) {
  let x = get(id),
    s = +id[0],
    rows = []
  if (s === 0) {
    x.opts.forEach((o, j) => {
      let idx = abc.indexOf(x.ans[j]),
        right = o[idx],
        labels = (v) => v.match(/aria-label="([^"]*)"/)?.[1].split('. ') || []
      rows.push('<p>Frame ' + (j + 5) + ' · ' + x.ans[j] + '</p><div class=frames>' + right + '</div>')
      if (labels(right)[0] !== 'Matrix')
        o.forEach((v, k) => {
          if (k === idx) return
          let q = labels(v),
            p = labels(right),
            h = q.findIndex((z, n) => z !== p[n])
          if (h !== -1)
            rows.push('<p>' + abc[k] + ' shows ' + q[h] + '. The rule requires ' + p[h] + '.</p>')
        })
    })
  }
  if (s === 1) {
    let equations = x.body
      .replaceAll('<br>', '|')
      .replace(/<[^>]*>/g, '')
      .split('|')
    rows = equations.map(
      (eq) =>
        '<p>' + eq + ' &nbsp; → &nbsp; ' + eq.replace(/[A-E]/g, (c) => x.ans[abc.indexOf(c)]) + '</p>',
    )
  }
  if (s === 2) {
    rows = x.why
      .split('. ')
      .slice(1)
      .map((p, i) => '<p>' + (i + 1) + '. ' + p + '</p>')
  }
  if (s === 3) {
    let a = x.opts[0],
      idx = abc.indexOf(x.ans[0]),
      target = a[idx]
    rows = a.map((v, j) => {
      if (j === idx) return ''
      let delta = Number(v) - Number(target)
      return (
        '<p><b>' +
        abc[j] +
        ' · ' +
        v +
        '</b><br>' +
        (x.feedback?.[j] ||
          (Number.isFinite(delta)
            ? 'This differs from the calculated value by ' +
              Math.abs(delta) +
              '. Check the base, sign and units in the calculation above.'
            : 'Compare this claim with the supported conclusion “' + target + '”. ' + x.why)) +
        '</p>'
      )
    })
  }
  return rows.length
    ? '<details><summary>' +
        (s === 1
          ? 'Check each substitution'
          : s === 2
            ? 'Follow the deductions'
            : 'Compare the options') +
        '</summary>' +
        rows.join('') +
        '</details>'
    : ''
}
function rapid(i) {
  let j = i % 100,
    a = 5 + (j % 16),
    b = 1 + Math.floor(j / 16),
    t = Math.floor(i / 100) % 3
  let value = [a * a, a * b, a * b][t]
  return {
    body: '<p>Calculate mentally.</p>',
    q: [a + '²', 10 * b + '% of ' + a * 10, a + ' × ' + b][t],
    ans: [String(value)],
    why:
      t === 0
        ? 'Multiply ' + a + ' by itself.'
        : t === 1
          ? '10% is ' + a + '. Multiply it by ' + b + '.'
          : 'Use ' + a + ' × ' + (b - 1) + ' + ' + a + '.',
  }
}
