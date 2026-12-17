// A scene reuses the recorded phrase IDs, so learners can compare their own answer.
const scenes = [
  [
    'At the bakery',
    'In der Bäckerei',
    ['Guten Morgen! Was darf es sein?', 'Order one bread roll.', 24, 26, 29],
    ['Mit oder ohne Butter?', 'Ask for butter.', 25, 28, 24],
    ['Sonst noch etwas?', 'Order a coffee without milk.', 26, 28, 25],
    ['Das macht vier Euro.', 'Ask whether you can pay by card.', 29, 27, 28],
  ],
  [
    'At the station',
    'Am Bahnhof',
    ['Guten Tag! Wohin möchten Sie fahren?', 'Ask for a ticket to Cologne.', 36, 38, 39],
    ['Einfach oder hin und zurück?', 'Choose a one-way ticket.', 38, 40, 36],
    ['Hier ist Ihre Fahrkarte.', 'Ask when the train leaves.', 39, 41, 40],
    ['Um vierzehn Uhr.', 'Ask which platform to go to.', 40, 39, 41],
  ],
  [
    'Room viewing',
    'Zimmerbesichtigung',
    ['Sie rufen wegen der Anzeige an?', 'Find out if the room is available.', 72, 73, 76],
    ['Ja, ab Mai.', 'Ask about monthly rent.', 73, 74, 75],
    ['Fünfhundert Euro im Monat.', 'Ask about additional charges being included.', 74, 75, 77],
    ['Ja, außer Strom.', 'Ask to see the room.', 76, 77, 73],
  ],
  [
    'At the clinic',
    'In der Praxis',
    ['Guten Tag, wie kann ich Ihnen helfen?', 'Ask for an appointment.', 90, 93, 95],
    [
      'Was haben Sie für Beschwerden?',
      'Explain that you have had a fever since yesterday.',
      91,
      92,
      94,
    ],
    ['Haben Sie Ihre Versichertenkarte dabei?', 'Hand over your insurance card.', 93, 94, 92],
    ['Ich empfehle Ihnen dieses Medikament.', 'Ask how often to take it.', 95, 94, 90],
  ],
  [
    'Job interview',
    'Vorstellungsgespräch',
    ['Wie lange arbeiten Sie schon im Team?', 'Say how long you have worked in a team.', 133, 134, 135],
    ['Wann waren Sie mit dem Studium fertig?', 'Say when you graduated.', 134, 133, 137],
    ['Was möchten Sie über die Stelle wissen?', 'Ask for more detail about the duties.', 136, 135, 137],
    ['Wir sprechen noch mit anderen Bewerbern.', 'Ask when to expect a reply.', 137, 132, 136],
  ],
  [
    'An approaching deadline',
    'Eine knappe Frist',
    ['Schaffen Sie es bis morgen?', 'Explain that you cannot meet the deadline.', 168, 170, 172],
    ['Was ist das Problem?', 'Explain that two documents are missing.', 169, 171, 173],
    ['Die Frist endet morgen um neun Uhr.', 'Politely request an extension.', 170, 168, 169],
    ['Sie haben bis Ende der Woche Zeit.', 'Promise to submit everything by Friday.', 172, 171, 173],
  ],
]
function sceneList() {
  return (
    '<div class="box"><h3>' +
    bi('Role-play', 'Rollenspiele') +
    '</h3>' +
    [0, 1]
      .map((j) => {
        const i = lex.level * 2 + j
        return btn(
          (lex.scenes?.[i] ? '✓ ' : '') + scenes[i][locale === 'de' ? 1 : 0] + ' →',
          'playScene(' + i + ')',
          'block soft',
        )
      })
      .join('') +
    '</div>'
  )
}
function playScene(i, step = 0, choice = null) {
  let scene = scenes[i]
  if (step === 4) {
    lex.scenes ??= {}
    if (!lex.scenes[i]) lex.xp += 20
    lex.scenes[i] = true
    save()
    germanScreen(
      '<div class="box gap"><h2>' +
        bi('Conversation complete', 'Gespräch geschafft') +
        '</h2><p>' +
        bi(
          'Read the dialogue aloud. Then cover your replies and try again.',
          'Lies das Gespräch laut. Decke dann deine Antworten ab und versuche es erneut.',
        ) +
        '</p>' +
        scene
          .slice(2)
          .map(([line, , id]) => '<p lang=de>' + line + '<br><b>' + wordsDE[id].de + '</b></p>')
          .join('') +
        btn(bi('Repeat', 'Wiederholen'), 'playScene(' + i + ')', 'primary') +
        '</div>',
    )
    return
  }
  let [line, goal, ...answers] = scene[step + 2],
    ok = answers[0] === choice
  let body =
    '<div class="box gap"><div class=cap>' +
    scene[1] +
    ' · ' +
    (step + 1) +
    ' / 4</div><h2 lang=de>' +
    line +
    '</h2><p>' +
    goal +
    '</p>'
  body += mix(answers, rng(70833 + step * 32 + i))
    .map(
      (id) =>
        '<button lang=de class="block choice ' +
        (id === choice ? (ok ? 'rightChoice' : 'wrongChoice') : '') +
        '" ' +
        (ok || choice === id ? 'disabled' : '') +
        ' onclick="playScene(' +
        i +
        ',' +
        step +
        ',' +
        id +
        ')">' +
        wordsDE[id].de +
        '</button>',
    )
    .join('')
  if (choice !== null)
    body +=
      '<div class="answer ' +
      (ok ? '' : 'bad') +
      '"><b>' +
      wordsDE[choice].en +
      '</b>' +
      audioDE(choice) +
      (ok
        ? btn(bi('Continue →', 'Weiter →'), 'playScene(' + i + ',' + (step + 1) + ')', 'primary')
        : bi(
            'That reply means something else. Try again.',
            'Diese Antwort bedeutet etwas anderes. Versuche es noch einmal.',
          )) +
      '</div>'
  germanScreen(body + '</div>')
}
