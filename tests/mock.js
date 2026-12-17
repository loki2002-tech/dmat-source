const global = globalThis
const assert = require('node:assert/strict')
let elements = {}
global.document = {
  body: {},
  addEventListener() {},
  querySelector: (k) => (elements[k] ??= { close() {}, showModal() {} }),
  getElementById: () => null,
}
global.scrollTo = global.setInterval = () => {}
global.localStorage = { getItem() {}, setItem() {} }
global.confirm = () => true
