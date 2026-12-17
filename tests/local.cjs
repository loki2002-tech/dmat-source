// Exercise the file:// entry point without an HTTP server.
const fs = require('node:fs')
const {JSDOM,VirtualConsole} = require('jsdom')
const assert = require('node:assert/strict')
const virtualConsole = new VirtualConsole()
virtualConsole.on('jsdomError', error => {console.error(error.message); process.exitCode=1})
JSDOM.fromFile('dist/index.html', {
  virtualConsole, resources:'usable', runScripts:'dangerously',
  beforeParse(w){ w.scrollTo=()=>{};w.HTMLDialogElement.prototype.close=function(){this.open=false} }
}).then(dom=>dom.window.addEventListener('load',()=>{
  const w=dom.window,q=selector=>w.document.querySelector(selector)
  try {
    assert.equal(w.location.protocol,'file:')
    assert.equal(q('h1').textContent,'Your dMAT preparation')
    w.go(8)
    q('.gstart button').click()
    assert.equal(q('h1').textContent,'Begrüßung')
    w.go(2)
    w.mock(9)
    assert.equal(q('.quiz h2').textContent,'Mock J')
    for(let i=0;i<180;i++) assert(fs.statSync('dist/german/audio/'+i+'.mp3').size>1000)
    for(let n of w.document.querySelectorAll('script[src],link[href]')) assert(fs.existsSync('dist/'+(n.getAttribute('src')||n.getAttribute('href'))))
    console.log('Offline startup, asset checks, first German lesson and Mock J passed')
  } finally { w.close() }
}))
