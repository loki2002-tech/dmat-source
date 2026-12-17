const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm')
const slot = {
  isConnected: true,
  replaceChildren() {
    this.child = null
  },
  appendChild(el) {
    this.child = el
  },
}
const note = {}
let clock = 0,
  scheduled = new Map(),
  script,
  events,
  destroyed = 0
const c = vm.createContext({
  URL,
  location: { protocol: 'https:', origin: 'https://example.org' },
  setTimeout(fn, ms) {
    scheduled.set(++clock, { fn, ms })
    return clock
  },
  clearTimeout(id) {
    scheduled.delete(id)
  },
  document: {
    getElementById: (n) => (n === 'movieSlot' ? slot : note),
    createElement: (tag) => ({ tag, remove() {} }),
    head: {
      appendChild(el) {
        script = el
      },
    },
  },
  names: [],
  fields: [],
  data: { done: {} },
})
for (const name of ['player', 'videos'])
  vm.runInContext(fs.readFileSync('dist/video/' + name + '.js', 'utf8'), c)
function fire(ms) {
  let pair = [...scheduled].find(([, t]) => t.ms === ms)
  assert.ok(pair)
  scheduled.delete(pair[0])
  pair[1].fn()
}
;(async () => {
  let p = c.playHere(31)
  assert.equal(script.src, 'https://www.youtube.com/iframe_api')
  script.onerror()
  await p
  assert.match(note.textContent, /could not start/)
  assert.ok(!slot.child)
  p = c.playHere(31)
  fire(9000)
  await p
  assert.match(note.textContent, /Watch on YouTube/)
  p = c.playHere(31)
  c.YT = {
    Player: class {
      constructor(frame, { events: e }) {
        events = e
      }
      destroy() {
        destroyed++
      }
    },
  }
  c.onYouTubeIframeAPIReady()
  await p
  assert.equal(new URL(slot.child.src).pathname, '/embed/NKEhdsnKKHs')
  assert.equal(new URL(slot.child.src).searchParams.get('origin'), c.location.origin)
  assert.equal(slot.child.referrerPolicy, 'strict-origin-when-cross-origin')
  fire(13000)
  assert.equal(slot.child, null)
  assert.match(note.textContent, /time/)
  await c.playHere(31)
  events.onReady()
  assert.match(note.textContent, /ready/)
  events.onStateChange({ data: 1 })
  assert.match(note.textContent, /Playing/)
  events.onStateChange({ data: 3 })
  fire(12000)
  assert.match(note.textContent, /Still buffering/)
  events.onStateChange({ data: 0 })
  assert.match(note.textContent, /finished/)
  for (let code of [2, 5, 100, 101, 150, 153, 999]) {
    await c.playHere(31)
    events.onError({ data: code })
    assert.ok(!slot.child)
    assert.match(note.textContent, /Watch on YouTube/)
  }
  await c.playHere(6)
  let previous = events
  await c.playHere(12)
  previous.onError({ data: 153 })
  assert.ok(slot.child)
  assert.equal(new URL(slot.child.src).hostname, 'www.youtube.com')
  c.stopVideo()
  assert.equal(scheduled.size, 0)
  assert.ok(destroyed > 0)
  console.log(
    'Simulated YouTube API failures, ready, playback, buffering, timeout, cleanup and stale callbacks passed',
  )
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
