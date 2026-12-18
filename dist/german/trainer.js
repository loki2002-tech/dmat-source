// Lessons keep English support available even when navigation is in German.
const bi = (en, de) => (locale === 'de' ? de : en)
const lex = (data.german ??= { xp: 0, days: {}, learned: {}, due: {}, level: 0, session: null })
const levelsDE = ['A1', 'A2', 'B1']
const headingDE = (i) => germanUnits[i][locale]
const dueGerman = () =>
  Object.keys(lex.due)
    .filter((i) => lex.due[i].date <= today())
    .map(Number)
let soundDE = null
function stopDE() {
  document.querySelectorAll?.('.speakingWord')?.forEach?.((el) => el.classList.remove('speakingWord'))
  if (soundDE) {
    soundDE.pause()
    soundDE = null
  }
}
function listenDE(id, slow = false) {
  stopDE()
  const sound = (soundDE = new Audio((slow ? 'german/careful/' : 'german/audio/') + id + '.mp3'))
  sound.playbackRate = 1
  sound.play().catch(() => {
    if (soundDE !== sound) return
    const el = document.getElementById('soundHelp')
    if (el)
      el.textContent = bi(
        'Audio unavailable. Open the text hint or check the extracted audio folder.',
        'Audio nicht verfügbar. Öffne den Texthinweis oder prüfe den entpackten Audioordner.',
      )
  })
}
function audioDE(id) {
  return (
    '<div class="hear">' +
    btn('▶ ' + bi('Listen', 'Anhören'), 'listenDE(' + id + ')', 'primary') +
    btn('▷ ' + bi('Slow & clear', 'Langsam und deutlich'), 'listenDE(' + id + ',true)') +
    '</div>'
  )
}
function streakDE() {
  let offset = lex.days[today()] ? 0 : 1,
    n = 0
  while (lex.days[iso(stamp(today()) - (n + offset) * 86400000)]) n++
  return n
}
function levelDE(i) {
  lex.level = i
  save()
  go(8, false)
}
function learnPage() {
  const units = range(germanUnits.length).filter((i) => germanUnits[i].level === levelsDE[lex.level]),
    count = units.filter((i) => lex.learned[i]).length
  const next = units.find((i) => !lex.learned[i]) ?? units[0],
    due = dueGerman().length
  let a = lex.session
  return (
    '<div class="germanPage"><div class="row wrap gtop"><h1>' +
    bi('Learn German', 'Deutsch lernen') +
    '</h1><span class=score>' +
    lex.xp +
    ' XP　·　' +
    streakDE() +
    ' ' +
    bi('day streak', 'Tage in Folge') +
    '</span></div>' +
    beginnerPanel() +
    '<section class=gstart><div class=cap>' +
    bi('Everyday German', 'Deutsch im Alltag') +
    '　/　' +
    levelsDE[lex.level] +
    '</div><h2>' +
    bi('German for real life', 'Deutsch fürs Leben') +
    '</h2><p>' +
    bi(
      'Listen, build sentences and practise speaking. Start with greetings, then work towards conversations at home, at university and at work.',
      'Höre zu, bilde Sätze und übe das Sprechen. Beginne mit Begrüßungen und übe dann Gespräche zu Hause, an der Uni und am Arbeitsplatz.',
    ) +
    '</p>' +
    (a
      ? btn(bi('Resume lesson', 'Fortsetzen') + ' →', 'renderDE()', 'primary')
      : btn(
          (count ? bi('Continue', 'Weiter') : bi('Start', 'Starten')) + ' · ' + headingDE(next) + ' →',
          'openDE(' + next + ')',
          'primary',
        )) +
    (due ? ' ' + btn(bi('Review', 'Wiederholen') + ' · ' + due, 'startDE(-1)') : '') +
    '</section>' +
    '<div class="row wrap tracks">' +
    levelsDE
      .map((level, i) =>
        btn(
          level +
            ' · ' +
            [
              bi('First steps', 'Erste Schritte'),
              bi('Daily life', 'Alltag'),
              bi('Conversations', 'Gespräche'),
            ][i],
          'levelDE(' + i + ')',
          lex.level === i ? 'primary' : '',
        ),
      )
      .join('') +
    '</div>' +
    '<div class=split><section><div class=row><h2>' +
    bi('Your lessons', 'Deine Lektionen') +
    '</h2><small>' +
    count +
    ' / ' +
    units.length +
    '</small></div><div class=pathDE>' +
    units
      .map(
        (i) =>
          '<button class="lessonDE ' +
          (i === next ? 'nextDE' : '') +
          '" onclick="openDE(' +
          i +
          ')"><span class="stone ' +
          (lex.learned[i] ? 'passed' : '') +
          '">' +
          (lex.learned[i] ? '✓' : String(i + 1).padStart(2, '0')) +
          '</span><span><b>' +
          germanUnits[i].en +
          '</b><small lang=de>' +
          germanUnits[i].de +
          '</small></span><span>→</span></button>',
      )
      .join('') +
    '</div></section>' +
    '<aside><h2>' +
    bi('Daily goal', 'Tagesziel') +
    '</h2><div class=box><b>' +
    Math.min(lex.days[today()] || 0, 12) +
    ' / 12 ' +
    bi('correct', 'richtig') +
    '</b><div class=bar><div style="width:' +
    Math.min(100, ((lex.days[today()] || 0) / 12) * 100) +
    '%"></div></div><p>' +
    bi(
      'Practise for ten minutes. Say each phrase aloud, then try it without looking. Missed phrases come back for review.',
      'Übe zehn Minuten. Sprich jeden Satz laut und wiederhole ihn aus dem Gedächtnis. Fehler kommen in die Wiederholung.',
    ) +
    '</p>' +
    btn(bi('Review due phrases', 'Fällige Sätze') + ' · ' + due, 'startDE(-1)') +
    '</div>' +
    sceneList() +
    '<details open><summary>' +
    bi('Start with the sounds', 'Aussprache für den Einstieg') +
    '</summary><p><b>ei</b> · my　 <b>ie</b> · see<br><b>w</b> · very　 <b>z</b> · ts in cats<br><b>sch</b> · shoe　 <b>ß</b> · ss</p><p>For <b>ü</b>, say “ee” with rounded lips. For <b>ö</b>, start with the vowel in “bed” and round your lips. These are approximate cues.</p>' +
    audioDE(7) +
    '<small>Ich heiße Alex.</small></details>' +
    '<details><summary>' +
    bi('Level check and next steps', 'Niveau prüfen und weiterlernen') +
    '</summary><p>' +
    bi(
      'These are guided drills, not a certificate. Work on listening, conversation, reading and writing with the full courses and sample exams.',
      'Die Übungen ersetzen kein Zertifikat. Trainiere Hören, Sprechen, Lesen und Schreiben mit Kursen und Modelltests.',
    ) +
    '</p>' +
    link('DW · Nicos Weg', 'https://learngerman.dw.com/en/nicos-weg/c-36519789') +
    levelsDE
      .map(
        (l) =>
          '<p>' +
          link(
            'Goethe-Institut · ' + l,
            'https://www.goethe.de/en/spr/prf/ueb/p' + l.toLowerCase() + '.html',
          ) +
          '</p>',
      )
      .join('') +
    '</details><div id=soundHelp role=status></div></aside></div></div>'
  )
}
function germanScreen(html) {
  stopDE()
  page = 8
  main.className = ''
  main.innerHTML =
    '<div class="germanPage courseScreen">' +
    btn('← ' + bi('My lessons', 'Meine Lektionen'), 'go(8)', 'textBtn') +
    html +
    '<div id=soundHelp role=status></div></div>'
  scrollTo(0, 0)
}
function openDE(i) {
  let u = germanUnits[i]
  germanScreen(
    '<div class=cap>' +
      u.level +
      ' / ' +
      (i + 1) +
      '</div><h1>' +
      u.de +
      '</h1><p>' +
      u.en +
      '</p><div class=quickLesson>' +
      u.tip +
      '</div>' +
      u.words
        .map(
          (w) =>
            '<div class="row wrap phraseDE"><div><b lang=de>' +
            w.de +
            '</b><br>' +
            w.en +
            '</div>' +
            audioDE(w.id) +
            wordStrip(w.de) +
            '</div>',
        )
        .join('') +
      '<div class="row wrap gap">' +
      btn(bi('Start 12 exercises', '12 Übungen starten') + ' →', 'startDE(' + i + ')', 'primary') +
      btn(bi('Conversation practice', 'Gespräch üben'), 'talkDE(' + i + ',0)') +
      '</div>',
  )
}
function talkDE(i, j) {
  let u = germanUnits[i],
    w = u.words[j]
  germanScreen(
    '<div class="box gap"><div class=cap>' +
      u.de +
      ' · ' +
      (j + 1) +
      ' / 6</div><h2>' +
      bi('How would you say this?', 'Wie sagst du das?') +
      '</h2><h3>' +
      w.en +
      '</h3><p>' +
      bi(
        'Say it out loud before revealing the model. Your voice stays private.',
        'Sprich laut, bevor du die Lösung ansiehst. Deine Stimme wird nicht aufgenommen.',
      ) +
      '</p><details><summary>' +
      bi('Compare and repeat', 'Vergleichen und wiederholen') +
      '</summary><h2 lang=de>' +
      w.de +
      '</h2>' +
      audioDE(w.id) +
      '</details><div class=gap>' +
      btn(
        j < 5 ? bi('Next →', 'Weiter →') : bi('Finish', 'Fertig'),
        j < 5 ? 'talkDE(' + i + ',' + (j + 1) + ')' : 'openDE(' + i + ')',
        'primary',
      ) +
      '</div></div>',
  )
}
function startDE(i) {
  if (i === -1 && !dueGerman().length)
    return popup(
      '<p>' +
        bi('Nothing due yet. Try a lesson first.', 'Noch nichts fällig. Beginne mit einer Lektion.') +
        '</p>',
    )
  if (
    lex.session &&
    !confirm(bi('Replace your current German exercise?', 'Laufende Deutschübung ersetzen?'))
  )
    return
  let ids = i < 0 ? dueGerman().slice(0, 12) : germanUnits[i].words.map((w) => w.id)
  let queue = ids.map((id, j) => [id, i < 0 ? j % 4 : j % 2])
  if (i >= 0) queue.push(...ids.map((id, j) => [id, j % 3 === 2 ? 3 : 2]))
  lex.session = { i, queue, pos: 0, attempt: 0, hits: 0, feedback: 0, tiles: [], missed: [], xp: 0 }
  save()
  renderDE()
}
function normalizeDE(t) {
  return t
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[,.!?]/g, '')
    .replace(/\s+/g, ' ')
}
function tokensDE(w) {
  let source = w.de.split(' '),
    a = mix(source, rng(4531 + w.id * 409))
  if (a.length > 1 && a.join(' ') === w.de) a.push(a.shift())
  return a
}
function optionsDE(w, pos) {
  let rnd = rng(6329 + w.id * 747 + pos),
    pool = germanUnits[Math.floor(w.id / 6)].words.filter((v) => v.id !== w.id)
  return mix([w, ...mix(pool, rnd).slice(0, 3)], rnd)
}
function tileDE(k, undo) {
  let a = lex.session
  if (a.feedback) return
  if (undo) a.tiles.splice(k, 1)
  else if (!a.tiles.includes(k)) a.tiles.push(k)
  save()
  renderDE(false)
}
function renderDE(top = true) {
  let a = lex.session
  if (!a) return go(8)
  let [id, kind] = a.queue[a.pos],
    w = wordsDE[id],
    tile = tokensDE(w)
  const title = [
    bi('Choose the meaning', 'Bedeutung wählen'),
    bi('Listen and choose', 'Hören und auswählen'),
    bi('Build the sentence', 'Satz bilden'),
    bi('Write in German', 'Auf Deutsch schreiben'),
  ][kind]
  const choices =
    kind < 2
      ? optionsDE(w, a.pos)
          .map(
            (o) =>
              '<button class="block choice ' +
              (a.feedback && o.id === id
                ? 'rightChoice'
                : a.feedback && o.id === a.picked
                  ? 'wrongChoice'
                  : '') +
              '" ' +
              (a.feedback ? 'disabled' : '') +
              ' onclick="gradeDE(' +
              o.id +
              ')">' +
              o.en +
              '</button>',
          )
          .join('')
      : kind === 2
        ? '<div class=wordLine>' +
          a.tiles.map((k, n) => btn(tile[k], 'tileDE(' + n + ',true)')).join(' ') +
          '</div><div class=tilePool>' +
          tile
            .map(
              (v, k) =>
                '<button class=choice ' +
                (a.tiles.includes(k) || a.feedback ? 'disabled' : '') +
                ' onclick="tileDE(' +
                k +
                ',false)">' +
                v +
                '</button>',
            )
            .join('') +
          '</div>'
        : '<form onsubmit="event.preventDefault();gradeDE()"><label>' +
          bi('Type your translation', 'Übersetzung eingeben') +
          '<input class=deInput id=typed autocomplete=off spellcheck=false ' +
          (a.feedback ? 'disabled' : '') +
          '></label><small>ä = ae　ö = oe　ü = ue　ß = ss</small></form>'
  let head =
    '<div class="row gap"><b>' +
    bi('Exercise', 'Übung') +
    ' ' +
    (a.pos + 1) +
    ' / ' +
    a.queue.length +
    '</b><b>' +
    a.xp +
    ' XP</b></div><div class=bar><div style="width:' +
    (100 * (a.pos + (a.feedback ? 1 : 0))) / a.queue.length +
    '%"></div></div>'
  let revealed =
    '<div class="answer ' +
    (a.feedback === 1 ? '' : 'bad') +
    '"><b>' +
    (a.feedback === 1
      ? bi('Correct!', 'Richtig!')
      : bi('Try this model again later', 'Später noch einmal üben')) +
    '</b><h3 lang=de class=gap>' +
    w.de +
    '</h3><p>' +
    w.en +
    '</p>' +
    audioDE(id) +
    wordStrip(w.de) +
    '<p class=muted>' +
    germanUnits[Math.floor(id / 6)].tip +
    '</p></div>' +
    btn(bi('Continue →', 'Weiter →'), 'advanceDE()', 'primary gap')
  let hint =
    kind === 1
      ? '<details><summary>' + bi('Text hint', 'Texthinweis') + '</summary>' + w.de + '</details>'
      : ''
  let html =
    head +
    '<div class=box><div class=cap>' +
    title +
    '</div>' +
    (kind === 1 ? '' : '<h2>' + (kind === 0 ? w.de : w.en) + '</h2>') +
    (kind < 2 ? audioDE(id) + hint : '') +
    choices +
    (a.feedback
      ? revealed
      : kind >= 2
        ? '<p class=muted>' +
          bi(
            'Use the wording from this lesson. Other translations may also be valid.',
            'Nutze den Wortlaut dieser Lektion. Andere Übersetzungen können ebenfalls richtig sein.',
          ) +
          '</p>' +
          btn(bi('Check', 'Prüfen'), 'gradeDE()', 'primary') +
          ' ' +
          btn(bi('Show model', 'Lösung anzeigen'), 'gradeDE(-1)', '')
        : '') +
    '</div>'
  if (top) germanScreen(html)
  else
    main.querySelector('.courseScreen').innerHTML =
      btn('← ' + bi('My lessons', 'Meine Lektionen'), 'go(8)', 'textBtn') +
      html +
      '<div id=soundHelp role=status></div>'
}
function gradeDE(choice) {
  const a = lex.session
  if (!a || a.feedback) return
  const [id, kind] = a.queue[a.pos],
    w = wordsDE[id]
  let typed =
    kind === 2
      ? a.tiles.map((k) => tokensDE(w)[k]).join(' ')
      : kind === 3
        ? document.getElementById('typed').value
        : ''
  let ok = kind < 2 ? id === choice : choice !== -1 && normalizeDE(typed) === normalizeDE(w.de)
  a.picked = choice ?? -1
  a.feedback = ok ? 1 : 2
  a.attempt++
  if (ok) {
    a.hits++
    a.xp += 5
    lex.xp += 5
    lex.days[today()] = (lex.days[today()] || 0) + 1
    let old = lex.due[id],
      box = old?.last === today() ? old.box : Math.min(3, (old?.box ?? -1) + 1)
    lex.due[id] = { date: iso(stamp(today()) + [1, 3, 7, 14][box] * 86400000), box, last: today() }
  } else {
    if (!a.missed.includes(id)) {
      a.missed.push(id)
      a.queue.push([id, 0])
    }
    lex.due[id] = { date: today(), box: -1, last: '' }
  }
  save()
  renderDE(false)
  if (kind === 3) document.getElementById('typed').value = typed
}
function advanceDE() {
  let a = lex.session
  if (!a?.feedback) return
  a.pos++
  a.tiles = []
  a.feedback = 0
  if (a.pos < a.queue.length) {
    save()
    return renderDE()
  }
  const passed = a.hits / a.attempt >= 0.8,
    i = a.i
  if (i >= 0 && passed) lex.learned[i] = true
  lex.session = null
  save()
  germanScreen(
    '<div class="box gap"><div class=cap>+' +
      a.xp +
      ' XP</div><h1>' +
      bi('Session complete', 'Einheit beendet') +
      '</h1><h3>' +
      a.hits +
      ' / ' +
      a.attempt +
      ' ' +
      bi('correct', 'richtig') +
      '</h3><p>' +
      bi(
        'A lesson is complete at 80% accuracy. Revisit the phrases tomorrow.',
        'Ab 80 % ist die Lektion geschafft. Wiederhole die Sätze morgen.',
      ) +
      '</p>' +
      (i >= 0 ? btn(bi('Speak aloud', 'Laut sprechen'), 'talkDE(' + i + ',0)') + ' ' : '') +
      btn(bi('Back to lessons', 'Zurück zu den Lektionen'), 'go(8)', 'primary') +
      '</div>',
  )
}
