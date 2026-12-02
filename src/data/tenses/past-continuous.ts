import { c, i, o } from './build'
import type { Tense } from './types'

export const pastContinuous: Tense = {
  id: 'past-continuous',
  title: 'Past Continuous',
  ua: 'Минулий тривалий',
  symbol: '〰️  (минуле)',
  level: 'A2',
  tagline: 'Дія тривала в певний момент минулого — часто її щось перервало.',
  timeline: 'past-progress',
  when: [
    'Дія тривала в конкретний момент минулого: At 8 p.m. yesterday I was having dinner.',
    'Тривалу дію перервала коротка: I was sleeping when the phone rang.',
    'Дві дії тривали одночасно: Mum was cooking while Dad was reading.',
    'Фон для розповіді: The sun was shining and the birds were singing.'
  ],
  markers: ['at 5 o’clock yesterday', 'at that moment', 'when …', 'while …', 'all evening'],
  forms: [
    { label: 'Ствердження', formula: '{s|I / he / she / it} {a|was} {v|play}{e|ing}  ·  {s|we / you / they} {a|were} {v|play}{e|ing}', example: 'They were playing.' },
    { label: 'Заперечення', formula: "{s|he} {a|wasn't} / {s|they} {a|weren't} + {v|play}{e|ing}", example: "He wasn't playing." },
    { label: 'Питання', formula: '{a|Was} {s|he} / {a|Were} {s|they} {v|play}{e|ing}?', example: 'Were they playing?' }
  ],
  skills: [
    {
      id: 'form',
      kind: 'form',
      title: 'was / were + -ing',
      problem: 'Дитина пише «I were sleeping», «They was playing» або «He playing yesterday» — плутає was/were чи пропускає їх.',
      rule: {
        text: [
          'Past Continuous = was / were + дієслово з -ing. Це «минулий брат» Present Continuous: am/is → was, are → were.',
          'I / he / she / it → was. We / you / they → were.',
          "Заперечення: wasn't / weren't. Питання: Was he…? Were you…? What were you doing?"
        ],
        formula: ['{s|I} {a|was} {v|read}{e|ing}', '{s|They} {a|were} {v|read}{e|ing}', '{x|What} {a|were} {s|you} {v|do}{e|ing}?'],
        examples: [
          { en: 'At 9 p.m. I was watching a film.', ua: 'О 21:00 я дивився фільм.' },
          { en: 'We were walking in the park all evening.', ua: 'Ми гуляли в парку весь вечір.' },
          { en: 'What were you doing at 7?', ua: 'Що ти робив о 7?' }
        ],
        trap: 'Правопис -ing той самий, що в Present Continuous: run → running, make → making.'
      },
      game: '«Алібі»: «Учора о 18:00 у сусідів зник торт!» Батьки питають кожного: «What were you doing at 6 p.m.?» Дитина відповідає повним реченням (I was reading in my room). Потім міняйтеся ролями.',
      check: [
        c('At 8 o’clock yesterday I ___ my homework.', ['was doing', 'were doing', 'did doing'], 'I → was doing.'),
        c('The children ___ in the garden.', ['were playing', 'was playing', 'playing'], 'The children = they → were playing.'),
        i('Зроби питання: «He was sleeping.»', ['Was he sleeping'], 'Was виходить на початок.')
      ],
      exercises: [
        c('It ___ all day yesterday.', ['was raining', 'were raining', 'raining'], 'It → was raining.'),
        c('You ___ very fast!', ['were driving', 'was driving', 'driving'], 'You → завжди were.'),
        i('My parents ___ (work) at that moment.', 'were working', 'My parents = they → were working.'),
        i('She ___ (wait) for the bus at 7:30.', 'was waiting', 'She → was waiting.'),
        i("Зроби заперечення: «We were sleeping.»", ["We weren't sleeping", 'We were not sleeping'], "Were + not = weren't."),
        c('What ___ you ___ at 10 a.m.?', ['were … doing', 'was … doing', 'did … doing'], 'You → were + doing.'),
        o('I was talking to my friend', 'Я розмовляв з другом.', 'I → was + talking.'),
        o('Were you listening to music', 'Ти слухав музику?', 'Were + you + listening.')
      ]
    },
    {
      id: 'contrast',
      kind: 'contrast',
      title: 'Past Continuous чи Past Simple?',
      problem: 'Дитина не розрізняє тривалу дію-фон і коротку подію: «When the phone was ringing, I slept».',
      rule: {
        text: [
          'Уяви кадр фільму: довга дія-фон — це хвиля 〰️ (Past Continuous). Коротка подія, що «вривається», — точка • (Past Simple).',
          'When + коротка подія: I was sleeping when the phone rang.',
          'While + тривала дія: While I was sleeping, the phone rang.',
          'Дії одна за одною (спочатку, потім) — усі в Past Simple: I got up, washed and had breakfast.'
        ],
        formula: ['{s|I} {a|was} {v|sleep}{e|ing} {x|when} {s|the phone} {v|rang}', '{x|While} {s|we} {a|were} {v|walk}{e|ing}, {s|it} {v|start}{e|ed} to rain'],
        examples: [
          { en: 'I was having a shower when you called.', ua: 'Я був у душі, коли ти подзвонив.' },
          { en: 'While Mum was cooking, the cat stole a fish.', ua: 'Поки мама готувала, кіт поцупив рибу.' },
          { en: 'He opened the door and went in.', ua: 'Він відчинив двері й зайшов. (дії по черзі)' }
        ],
        trap: 'Довга дія не обов’язково довга в часі — головне, що вона «вже тривала», коли сталася подія.'
      },
      game: '«Плесни-перебий»: один розповідає тривалу дію (I was walking in the forest…). Другий плескає в долоні й додає подію (…when a bear jumped out!). Записати найсмішнішу історію.',
      check: [
        c('I ___ TV when the lights went out.', ['was watching', 'watched', 'were watching'], 'Тривала дія-фон, яку перервала подія → was watching.'),
        c('While we were walking, it ___ to rain.', ['started', 'was starting', 'starts'], 'Коротка подія, що перервала прогулянку → started.'),
        c('He came home, ___ dinner and went to bed.', ['had', 'was having', 'has'], 'Дії по черзі — усі в Past Simple.')
      ],
      exercises: [
        c('When Ann arrived, we ___ dinner.', ['were having', 'had', 'have'], 'Ми вже вечеряли, коли вона прийшла.'),
        c('I ___ my leg while I was skiing.', ['broke', 'was breaking', 'break'], 'Зламав — коротка подія.'),
        c('The phone ___ while I was in the shower.', ['rang', 'was ringing', 'rings'], 'Дзвінок — коротка подія.'),
        c('What were you doing when the teacher ___ in?', ['came', 'was coming', 'come'], 'Вчитель зайшов — подія.'),
        i('She ___ (read) when she heard a strange noise.', 'was reading', 'Тривала дія, яку перервав звук.'),
        i('While I was doing my homework, my brother ___ (break) a cup.', 'broke', 'Розбив — коротка подія: broke.'),
        c('Яке речення про дії одна за одною?', ['She woke up, got dressed and left.', 'She was sleeping when the alarm rang.', 'While she was sleeping, it snowed.'], 'Woke up → got dressed → left — по черзі, усі в Past Simple.'),
        o('I was walking home when I met Ann', 'Я йшов додому, коли зустрів Аню.', 'Was walking (фон) + met (подія).')
      ]
    }
  ]
}
