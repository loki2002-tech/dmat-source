const vm = require('node:vm'),
  fs = require('node:fs')
const source = [
  'exam/bank',
  'exam/sets',
  'exam/extended',
  'ui/app',
  'ui/plan',
  'video/player',
  'video/videos',
  'ui/language',
  'german/course',
  'german/trainer',
  'german/scenes',
  'exam/tutor',
  'exam/clinic',
  'german/foundations',
  'exam/practice',
].map((s) => fs.readFileSync('dist/' + s + '.js', 'utf8'))
let read = (s) => fs.readFileSync('tests/' + s, 'utf8')
for (let previous of [false, true]) {
  const context = vm.createContext({ require, console })
  vm.runInContext(read('mock.js'), context)
  if (previous)
    vm.runInContext(
      `localStorage.getItem=()=>JSON.stringify({day:4,done:{'1-1':true},counts:{'0-0':false},miss:['0-0'],history:[{name:'Diagnostic',date:'12/17/2026',items:['0-0'],score:0,res:{}}],run:null})`,
      context,
    )
  source.forEach((file) => vm.runInContext(file, context))
  if (previous)
    vm.runInContext(
      "answers(0);assert.equal(data.history[0].score,0);assert.ok(data.previousChecks['1-1']);assert.equal(dueIds()[0],'0-0');console.log('Migration passed')",
      context,
    )
  else
    vm.runInContext(
      read('bank-check.js') +
        '\n' +
        read('flows.js') +
        '\n' +
        read('upgrades.js') +
        '\n' +
        read('coaching.js'),
      context,
    )
}
