// The supplement is optional. Opening a lesson never initiates a YouTube request.
const notes = [
  [
    'Plan the sitting',
    '20 tasks in 25 minutes gives you 75 seconds per Core task. Each timer starts fresh.',
    'For the Academic module, split 90 minutes across roughly 60 questions, including reading.',
  ],
  [
    'Track each property',
    'Picture an arrow in the top left pointing up. Each step it moves right and turns clockwise.',
    'After two steps it is in column three, pointing down. Treat position and rotation separately.',
  ],
  [
    'Keep one value in mind',
    'If A + B = 14 and B = 6, mentally replace B first.',
    'A = 14 − 6 = 8. Check the original sum before entering both values.',
  ],
  [
    'Eliminate across both lines',
    'In a 5 × 5 grid, a row with A, C and E still needs B and D.',
    'If the target column already has D, only B can fit. You can stop as soon as the target is forced.',
  ],
  [
    'Read for the rule',
    'A passage defines cost as €8 per order plus €2 per item. Identify what stays fixed.',
    'For one order of 4 items the charge is €8 + (4 × €2) = €16.',
  ],
  [
    'Separate turning from travelling',
    'Follow the object as if it were a compass. A quarter-turn clockwise goes ↑ → ↓ ←.',
    'After three clockwise turns from ↑ it points ←, regardless of the square it lands in.',
  ],
  [
    'Count changes, not frames',
    'A token covers 1, then 2, then 3 cells. The travel distances grow by one each time.',
    'To reach frame five move 4 cells from frame four. To reach six, start at five and advance 5 more.',
  ],
  [
    'Substitute before calculating',
    'Given B = 3A and A + B = 16, replace B with 3A.',
    'Four copies of A make 16. A = 4, B = 12. Check that 4 + 12 = 16.',
  ],
  [
    'Cancel one letter',
    'Add A + B = 14 and A − B = 6. The opposite B terms disappear.',
    '2A = 20, so A = 10. Then B = 14 − 10 = 4.',
  ],
  [
    'Use the range',
    'For A × B = 24 and A + B = 10, try positive factor pairs of 24.',
    'Only 4 and 6 add to 10. If A is larger, A = 6 and B = 4. Without that last condition the order is ambiguous.',
  ],
  [
    'Use the Latin square rule',
    'Each row and column contains A–E once. Ignore the extra Euler-square constraints in this background video.',
    'If a row lacks A and C and its first gap is in a column containing C, the first gap is A. The other gap must be C.',
  ],
  [
    'Check the chart scale',
    'Compare the tick labels before comparing bar heights. A rise from 40 to 50 is 10 units.',
    'Relative to the starting value this is 10 ÷ 40 = 25%.',
  ],
  [
    'Add like components',
    'Moving 5 east and 2 south gives (5, −2). Next move 3 west and 4 north.',
    'The net displacement is (5 − 3, −2 + 4) = (2, 2).',
  ],
  [
    'Multiply matching components',
    'The dot product combines two vectors into one number.',
    'For (3, 2) and (−1, 4), compute 3 × (−1) + 2 × 4 = 5.',
  ],
  [
    'Check whether the draws are independent',
    'With 3 red among 10 items, a first red has probability 3/10.',
    'Without replacement the next red has probability 2/9 given a first red. Both reds have probability 3/10 × 2/9 = 1/15.',
  ],
  [
    'Choose the correct base',
    'Of 200 people invited, 80 respond and 60 support the proposal.',
    'The response rate is 80/200 = 40%. Support among respondents is 60/80 = 75%.',
  ],
  [
    'Distinguish pressure types',
    'At 10 kPa per metre, the water contributes 30 kPa at 3 metres.',
    'With a surface pressure of 100 kPa, absolute pressure is 130 kPa. Only the water contribution scales with depth.',
  ],
  [
    'Divide voltage by resistance',
    'At constant voltage, doubling resistance halves current.',
    'A 10 V source across 5 Ω gives 2 A. Across 10 Ω it gives 1 A.',
  ],
  [
    'Identify the current paths',
    'Two identical 8 Ω resistors in one path add to 16 Ω.',
    'Put them on parallel paths and their equivalent resistance becomes 4 Ω.',
  ],
  [
    'Keep the units visible',
    'Concentration in grams per litre means mass divided by volume.',
    'With 12 g in 3 L, each litre contains 4 g on average.',
  ],
  [
    'Follow the solute mass',
    'A litre at 12 g/L holds 12 g. Add 2 L of water without losing any solute.',
    'The new total is 3 L, so concentration falls to 4 g/L.',
  ],
  [
    'Compare percentage changes',
    'A price rises 20% while quantity falls 10%. The magnitude of elasticity is 10/20 = 0.5.',
    'Using those starting values, revenue changes by a factor of 1.2 × 0.9 = 1.08.',
  ],
  [
    'Distinguish sales from earnings',
    'Selling 30 units for €10 generates €300. Variable cost is €6 per unit.',
    'After variable cost, €120 remains. Subtract €40 fixed cost for an €80 profit.',
  ],
  [
    'Use the initial value',
    'From 40 to 50 the increase is 10/40 = 25%.',
    'Returning from 50 to 40 is a fall of 10/50 = 20%. The base changes.',
  ],
  [
    'Separate stock and flow',
    'Start with 200 tonnes stored. Add 50 tonnes and release 30 in one year.',
    'The net flow is +20 tonnes per year. The final stock is 220 tonnes.',
  ],
  [
    'Trace one step at a time',
    'A split search halves the search space. With 16 candidates, successive sizes are 8, 4, 2 and 1.',
    'That is four halvings. Starting with 32 adds just one more halving.',
  ],
  [
    'Turn a rate into output',
    'At a fixed rate of 15 units per hour, two hours produce 30 units.',
    'If a later step processes only 12 per hour, sustainable output falls to 12 per hour.',
  ],
  [
    'Find the slower stage',
    'A line prepares 30 units per hour and checks 20. The check limits output to 20.',
    'Adding a second identical checker raises inspection capacity to 40. Preparation now limits output to 30.',
  ],
  [
    'Look for another explanation',
    'Students who attend tutorials score higher. They may also have spent more time studying beforehand.',
    'That earlier effort could explain the difference. The comparison alone does not prove causation.',
  ],
  [
    'Separate sampling from assignment',
    'A random sample helps represent a population. Random assignment determines who receives a treatment.',
    'A trial can randomise treatment among volunteers while still underrepresenting other groups.',
  ],
  [
    'Match the method to the question',
    'To learn how common a view is, use a well-sampled survey.',
    'To understand why people hold it, ask open-ended questions and compare themes.',
  ],
  [
    'Test the missing assumption',
    'Suppose an archive recorded 100 visits last year and 120 this year. A report says more people came.',
    'The same 20 visitors could have come five times each, then six times each. More visits alone cannot establish more visitors.',
  ],
  [
    'Compare possible causes',
    'Library traffic rose after hours were extended. A new bus route also opened that month.',
    'Compare with a similar library served by the new route whose hours stayed the same. This helps separate the explanations.',
  ],
  [
    'Cancel matching coefficients',
    'In 2A + B = 11 and A + B = 7, the coefficient of B is the same in both equations.',
    'Subtract the second from the first. A = 4. Substitute back to find B = 3.',
  ],
  [
    'Narrow the population',
    'If 15 of 60 respondents play chess and 6 of those 15 also play tennis, the conditional question uses only chess players.',
    'The share playing tennis among chess players is 6 ÷ 15 = 40%.',
  ],
  [
    'Halve the interval',
    'In a number guessing game, compare your guess with the middle of the remaining range. Each comparison discards half the possibilities.',
    'With 64 choices, six halvings suffice to leave one candidate.',
  ],
]
function shortLesson(i) {
  const [title, first, second] = notes[i]
  return (
    '<section class="quickLesson"><div class=cap>One-minute lesson</div><h3>' +
    title +
    '</h3><p>' +
    first +
    '</p><p>' +
    second +
    '</p></section>'
  )
}
function watchLink(i) {
  return (
    '<a class="watchDirect" target="_blank" rel="noopener" href="' +
    filmURL(i) +
    '">▶ ' +
    (isOfficial(i) ? 'Open official video' : 'Watch on YouTube') +
    ' ↗</a>'
  )
}
const transcripts = {
  QVKj3LADCnA:
    'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/49c357a7166c58e09f76f25512872fd9_QVKj3LADCnA.pdf',
  MPRKc4UPoJk:
    'https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/0c1ffb4da9a5e04b0277fab2032f8c2d_MPRKc4UPoJk.pdf',
  SE4P7IVCunE:
    'https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/d68f91578c16ffb99a7eccaf841a13b0_SE4P7IVCunE.pdf',
}
function playerPanel(i) {
  const transcript = transcripts[films[i][1]]
  const official = isOfficial(i)
  return (
    '<div class="row wrap playActions">' +
    watchLink(i) +
    (transcript ? link('Read MIT transcript (PDF)', transcript) : '') +
    (official ? '' : btn('Play here', 'playHere(' + i + ')', 'soft')) +
    '</div><div id="playerNote" class="muted gap" role="status" aria-live="polite">' +
    (official
      ? 'Official dMAT walkthrough · g.a.s.t.'
      : 'Watch in a new tab or select Play here to load the standard YouTube player.') +
    '</div><div id="movieSlot" class="filmPlayer">' +
    (official
      ? '<video controls playsinline preload="metadata" onerror="officialFailure(this)" src="' +
        filmURL(i) +
        '"></video>'
      : '') +
    '</div>'
  )
}
function officialFailure(el) {
  if (!el.isConnected) return
  el.hidden = true
  el.style.display = 'none'
  document.getElementById('playerNote').textContent =
    'The official player could not load. Try the link above or study the worked example below.'
}
const videoErrors = {
  2: 'YouTube did not recognise this video link.',
  5: 'This browser could not play the video format.',
  100: 'YouTube reports that this video is unavailable or private.',
  101: 'The publisher has disabled embedded playback.',
  150: 'The publisher has disabled embedded playback.',
  153: 'YouTube could not verify the referring site. Open the video directly.',
}
let ytRequest = null,
  activeVideo = null
function loadYT() {
  if (globalThis.YT?.Player) return Promise.resolve(globalThis.YT)
  if (ytRequest) return ytRequest
  ytRequest = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const timer = setTimeout(failed, 9000)
    function failed() {
      clearTimeout(timer)
      script.remove()
      ytRequest = null
      reject(new Error('YouTube player did not load'))
    }
    globalThis.onYouTubeIframeAPIReady = () => {
      clearTimeout(timer)
      resolve(globalThis.YT)
    }
    script.src = 'https://www.youtube.com/iframe_api'
    script.referrerPolicy = 'strict-origin-when-cross-origin'
    script.onerror = failed
    document.head.appendChild(script)
  })
  return ytRequest
}
function stopVideo() {
  const v = activeVideo
  activeVideo = null
  if (v) {
    clearTimeout(v.timer)
    try {
      v.player?.destroy()
    } catch {}
  }
}
async function playHere(i) {
  stopVideo()
  const slot = document.getElementById('movieSlot'),
    note = document.getElementById('playerNote')
  const v = (activeVideo = { slot })
  const current = () => activeVideo === v && slot.isConnected
  const status = (msg) => {
    if (current()) note.textContent = msg
  }
  function fail(msg) {
    if (!current()) return
    stopVideo()
    slot.replaceChildren()
    note.textContent = msg + ' Try Watch on YouTube above, or use the one-minute lesson below.'
  }
  status('Connecting to YouTube…')
  slot.replaceChildren()
  try {
    const api = await loadYT()
    if (!current()) return
    const frame = document.createElement('iframe')
    const url = new URL('https://www.youtube.com/embed/' + films[i][1])
    url.searchParams.set('enablejsapi', '1')
    url.searchParams.set('playsinline', '1')
    url.searchParams.set('rel', '0')
    const startAt = chapterStart[films[i][1]]
    if (startAt) url.searchParams.set('start', String(startAt))
    if (location.protocol === 'https:' || location.protocol === 'http:')
      url.searchParams.set('origin', location.origin)
    frame.title = films[i][2]
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
    frame.allowFullscreen = true
    frame.referrerPolicy = 'strict-origin-when-cross-origin'
    frame.onerror = () => fail('The video frame could not load.')
    frame.src = url.href
    slot.appendChild(frame)
    v.timer = setTimeout(() => fail('The player did not respond in time.'), 13000)
    v.player = new api.Player(frame, {
      events: {
        onReady() {
          if (!current()) return
          clearTimeout(v.timer)
          status('Player ready. Press ▶ inside the video to begin.')
        },
        onError(e) {
          fail(videoErrors[e.data] || 'YouTube could not play this lesson.')
        },
        onStateChange(e) {
          if (!current()) return
          clearTimeout(v.timer)
          if (e.data === 3) {
            status('Buffering…')
            v.timer = setTimeout(
              () =>
                status('Still buffering. Try a lower quality in the player or open YouTube directly.'),
              12000,
            )
          } else
            status(
              {
                1: 'Playing on this page.',
                0: 'Video finished. Try the quick check below.',
                2: 'Paused.',
              }[e.data] || 'Press ▶ to start playback.',
            )
        },
      },
    })
  } catch {
    fail('YouTube could not start on this page. A connection or browser restriction may be involved.')
  }
}
