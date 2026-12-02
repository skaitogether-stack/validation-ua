import { c, i, o } from './build'
import type { Tense } from './types'

export const presentPerfect: Tense = {
  id: 'present-perfect',
  title: 'Present Perfect',
  ua: 'Теперішній доконаний',
  symbol: '↗️',
  level: 'A2',
  tagline: 'Минуле, яке важливе зараз: досвід, результат, «вже / ще не».',
  timeline: 'perfect',
  when: [
    'Досвід за все життя (без «коли саме»): I have been to Lviv. Have you ever seen a whale?',
    'Результат, який видно зараз: I have lost my keys (і досі не можу знайти).',
    'Щойно / вже / ще не: She has just left. I haven’t finished yet.',
    'Від минулого до тепер: We have lived here for 5 years / since 2020.'
  ],
  markers: ['ever', 'never', 'just', 'already', 'yet', 'for', 'since', 'so far', 'recently'],
  forms: [
    { label: 'Ствердження', formula: '{s|I / you / we / they} {a|have} {v|seen}  ·  {s|he / she / it} {a|has} {v|seen}', example: 'She has seen it.' },
    { label: 'Заперечення', formula: "{s|I / they} {a|haven't} {v|seen}  ·  {s|he / she} {a|hasn't} {v|seen}", example: "He hasn't seen it." },
    { label: 'Питання', formula: '{a|Have} {s|you} {v|seen}?  ·  {a|Has} {s|she} {v|seen}?', example: 'Have you seen it?' }
  ],
  skills: [
    {
      id: 'form',
      kind: 'form',
      title: 'have / has + 3-тя форма',
      problem: 'Дитина пише «She have done», «I have went», «I have saw» — плутає have/has або 2-гу й 3-тю форми.',
      rule: {
        text: [
          'Present Perfect = have / has + 3-тя форма дієслова (past participle).',
          'I / you / we / they → have. He / she / it → has. Скорочення: I’ve, she’s, they’ve.',
          'Правильні дієслова: 3-тя форма = 2-га (played, watched). Неправильні — 3-тя колонка таблиці: go → went → gone, see → saw → seen, do → did → done.',
          "Заперечення: haven't / hasn't. Питання: Have you…? Has she…?"
        ],
        formula: ['{s|I} {a|have} {v|finish}{e|ed}', '{s|She} {a|has} {v|done}', '{a|Have} {s|you} {v|eaten}?'],
        examples: [
          { en: 'I have finished my homework.', ua: 'Я закінчив домашнє (і воно готове).' },
          { en: 'He has broken his phone.', ua: 'Він розбив телефон (і тепер телефон зламаний).' },
          { en: 'Have you eaten? — Yes, I have.', ua: 'Ти поїв? — Так.' }
        ],
        trap: 'I have went / I have saw — помилка: після have потрібна 3-тя форма (gone, seen), а не 2-га.'
      },
      game: '«Три колонки»: на картках неправильні дієслова. Батьки називають першу форму, дитина — другу й третю (go – went – gone). Помилкові картки — у «коробку повторення» на завтра.',
      check: [
        c('She ___ her homework.', ['has done', 'have done', 'has did'], 'She → has + done (3-тя форма do).'),
        c('Яке речення правильне?', ['We have seen this film.', 'We have saw this film.', 'We has seen this film.'], 'We → have + seen.'),
        i('go → went → ___', 'gone', '3-тя форма go — gone.')
      ],
      exercises: [
        i('see → saw → ___', 'seen', 'See – saw – seen.'),
        i('write → wrote → ___', 'written', 'Write – wrote – written.'),
        i('eat → ate → ___', 'eaten', 'Eat – ate – eaten.'),
        i('My dad ___ (fix) my bike.', ['has fixed', "dad's fixed"], 'My dad = he → has fixed.'),
        i('They ___ (buy) a new house.', ['have bought', "they've bought"], 'They → have + bought.'),
        c('I ___ my keys!', ['have lost', 'has lost', 'have losed'], 'I → have + lost.'),
        i("Зроби заперечення: «She has called me.»", ["She hasn't called me", 'She has not called me'], "Has + not = hasn't."),
        i('Зроби питання: «You have finished.»', ['Have you finished'], 'Have виходить на початок.'),
        o('My friends have gone to the cinema', 'Мої друзі пішли в кіно (і зараз там).', 'Have + gone.')
      ]
    },
    {
      id: 'experience',
      kind: 'meaning',
      title: 'Досвід: ever / never',
      problem: 'Дитина не розуміє, як сказати «я колись бував / ніколи не пробував», і перекладає дослівно минулим часом.',
      rule: {
        text: [
          'Коли говоримо про досвід за все життя і НЕ кажемо, коли саме, — Present Perfect.',
          'Have you ever…? = Чи ти колись…? I have never… = Я ніколи не…',
          'Never вже має «не», тому haven’t не потрібне: I have never eaten sushi (не «haven’t never»).',
          'Been = «бував»: I have been to London. (gone = поїхав і ще там)'
        ],
        formula: ['{a|Have} {s|you} {x|ever} {v|been} to Paris?', '{s|I} {a|have} {x|never} {v|tried} sushi'],
        examples: [
          { en: 'Have you ever ridden a horse?', ua: 'Ти колись їздив верхи?' },
          { en: 'I have never been on a plane.', ua: 'Я ніколи не літав літаком.' },
          { en: 'She has visited ten countries.', ua: 'Вона побувала в десяти країнах.' }
        ],
        trap: 'Ever ставимо в питаннях, never — у ствердженні з негативним змістом.'
      },
      game: '«Дві правди й одна неправда»: кожен каже три речення про свій досвід (I have been to Odesa. I have never eaten snails. I have met a famous person). Інші вгадують неправду і ставлять уточнення.',
      check: [
        c('___ you ever ___ a snake?', ['Have … seen', 'Did … saw', 'Have … saw'], 'Досвід без «коли» → Have you ever seen.'),
        c('I have ___ been to the sea.', ['never', 'ever', 'not ever'], 'Never = ніколи.'),
        c('Яке речення про досвід за все життя?', ['I have been to Kraków twice.', 'I went to Kraków last May.', 'I am going to Kraków.'], 'Немає «коли саме», говоримо про досвід → Present Perfect.')
      ],
      exercises: [
        c('Have you ___ tried Japanese food?', ['ever', 'never', 'yet'], 'Питання про досвід — ever.'),
        c("I've ___ seen snow in summer.", ['never', 'ever', 'yet'], 'Ніколи — never.'),
        i('She ___ (never / fly) in a helicopter.', ['has never flown', "she's never flown"], 'Has + never + flown.'),
        c('___ you ever ___ a famous person?', ['Have … met', 'Did … met', 'Have … meet'], 'Have + met (3-тя форма meet).'),
        c('Знайди помилку: «I haven’t never been to Italy.»', ["haven't never → have never", 'been → gone', 'помилки немає'], 'Never уже заперечує, haven’t зайве.'),
        o('Have you ever played golf', 'Ти колись грав у гольф?', 'Have + you + ever + played.'),
        o('We have never been to London', 'Ми ніколи не були в Лондоні.', 'Have + never + been.')
      ]
    },
    {
      id: 'just-already-yet',
      kind: 'meaning',
      title: 'just / already / yet',
      problem: 'Дитина не знає, куди ставити just, already, yet, і вживає yet у ствердженні.',
      rule: {
        text: [
          'Just = щойно. Already = вже. Обидва стоять між have/has і дієсловом: I have just eaten. She has already left.',
          'Yet = вже (у питаннях) або ще (у запереченнях). Стоїть у кінці речення: Have you finished yet? I haven’t finished yet.'
        ],
        formula: ['{s|I} {a|have} {x|just} {v|eaten}', '{s|She} {a|has} {x|already} {v|left}', "{s|I} {a|haven't} {v|finished} {x|yet}"],
        examples: [
          { en: 'The film has just started.', ua: 'Фільм щойно почався.' },
          { en: 'I have already done my homework.', ua: 'Я вже зробив домашнє.' },
          { en: "Has the bus come yet? — No, not yet.", ua: 'Автобус уже приїхав? — Ні, ще ні.' }
        ],
        trap: '«I have finished yet» — помилка. У ствердженні — already, yet лише в питанні або запереченні.'
      },
      game: '«Чек-лист дня»: увечері дитина перевіряє список справ англійською: «I have already cleaned my room. I haven’t read my book yet. I have just brushed my teeth.»',
      check: [
        c("I haven't done my homework ___ .", ['yet', 'already', 'just'], 'Заперечення + yet у кінці.'),
        c('The train has ___ left. You missed it by a minute!', ['just', 'yet', 'ever'], 'Щойно — just.'),
        o('She has already read this book', 'Вона вже прочитала цю книжку.', 'Already між has і read.')
      ],
      exercises: [
        c('Have you cleaned your room ___ ?', ['yet', 'already', 'just'], 'Питання + yet у кінці.'),
        c("Don't tell me the end! I haven't seen the film ___ .", ['yet', 'already', 'just'], 'Заперечення + yet.'),
        c("You don't need to buy bread. I have ___ bought some.", ['already', 'yet', 'ever'], 'Вже — already, у ствердженні.'),
        c('Яке речення правильне?', ['I have just woken up.', 'I have woken up just.', 'I just have woken yet.'], 'Just — між have і дієсловом.'),
        c('Знайди помилку: «We have finished the project yet.»', ['yet → already', 'have → has', 'помилки немає'], 'У ствердженні — already.'),
        o("He hasn't called me yet", 'Він мені ще не подзвонив.', "Hasn't + called + yet у кінці."),
        o('The lesson has just started', 'Урок щойно почався.', 'Has + just + started.')
      ]
    },
    {
      id: 'for-since',
      kind: 'meaning',
      title: 'for / since: «уже стільки часу»',
      problem: 'Дитина каже «I live here for 5 years» — переносить українське «я живу тут 5 років» у Present Simple.',
      rule: {
        text: [
          'Якщо дія почалася в минулому і триває досі, англійською потрібен Present Perfect, хоча українською ми кажемо в теперішньому.',
          'For + проміжок часу: for 3 years, for a week, for two hours.',
          'Since + точка початку: since 2020, since Monday, since I was 6.',
          'Питання: How long have you…? — Скільки часу ти вже…?'
        ],
        formula: ['{s|I} {a|have} {v|lived} here {x|for} 5 years', '{s|She} {a|has} {v|known} him {x|since} 2021'],
        examples: [
          { en: 'I have known Max for three years.', ua: 'Я знаю Макса три роки.' },
          { en: 'We have lived in Kyiv since 2019.', ua: 'Ми живемо в Києві з 2019 року.' },
          { en: 'How long have you had your cat?', ua: 'Скільки часу в тебе вже є кіт?' }
        ],
        trap: 'Українське «я живу тут два роки» → англійською «I have lived here for two years», а не «I live».'
      },
      game: '«Скільки вже?»: дитина складає речення про родину: «Mum has worked at the bank for 10 years. We have had our dog since 2022.» Батьки перевіряють for чи since.',
      check: [
        c('I ___ in this town for 5 years.', ['have lived', 'live', 'am living'], 'Почалося в минулому і триває досі → Present Perfect.'),
        c('She has played the piano ___ 2019.', ['since', 'for', 'from'], 'Точка початку (2019) → since.'),
        c('We have known each other ___ ten years.', ['for', 'since', 'during'], 'Проміжок (ten years) → for.')
      ],
      exercises: [
        c('___ two weeks', ['for', 'since'], 'Проміжок → for.'),
        c('___ last Monday', ['since', 'for'], 'Точка початку → since.'),
        c('___ I was five', ['since', 'for'], 'Точка початку → since.'),
        c('___ a long time', ['for', 'since'], 'Проміжок → for.'),
        c('How long ___ you had this phone?', ['have', 'do', 'are'], 'How long have you had…?'),
        i('Переклади: «Я знаю її з 2020 року.» I ___ her since 2020.', ['have known', "I've known"], 'Триває досі → have known.'),
        o('My parents have been married for 15 years', 'Мої батьки одружені 15 років.', 'Have been + for 15 years.'),
        c('Знайди помилку: «I am in this school since September.»', ['am → have been', 'since → for', 'помилки немає'], 'Триває з вересня досі → I have been.')
      ]
    },
    {
      id: 'vs-past-simple',
      kind: 'contrast',
      title: 'Present Perfect чи Past Simple?',
      problem: 'Найважча для україномовних помилка: «I have seen him yesterday» або «Did you ever be in Paris?».',
      rule: {
        text: [
          'Є конкретний минулий час (yesterday, last week, in 2020, ago, When…?) → тільки Past Simple.',
          'Немає часу, важливий досвід або результат зараз → Present Perfect.',
          'Часто розмова починається з Present Perfect (досвід), а деталі — у Past Simple: Have you ever been to Lviv? — Yes, I have. I went there last summer.'
        ],
        formula: ['{s|I} {a|have} {v|seen} this film. ↗️', '{s|I} {v|saw} it {x|yesterday}. •'],
        examples: [
          { en: "I've lost my phone. I lost it at school yesterday.", ua: 'Я загубив телефон (і досі не маю). Загубив учора в школі.' },
          { en: 'Have you been to Kyiv? — Yes, I went there in 2023.', ua: 'Ти бував у Києві? — Так, їздив у 2023-му.' },
          { en: 'When did you arrive?', ua: 'Коли ти приїхав? (When → Past Simple)' }
        ],
        trap: 'Ago, yesterday, last… і питання When…? НІКОЛИ не вживаються з Present Perfect.'
      },
      game: '«Досвід і деталі»: один питає «Have you ever…?», другий відповідає «Yes, I have» і обов’язково додає деталь у Past Simple: «I did it last summer at the sea».',
      check: [
        c('I ___ him yesterday.', ['saw', 'have seen', 'have saw'], 'Yesterday → Past Simple.'),
        c("I can't open the door. I ___ my key.", ['have lost', 'lost', 'lose'], 'Результат важливий зараз, часу немає → Present Perfect.'),
        c('When ___ you ___ to Odesa?', ['did … go', 'have … gone', 'have … been'], 'When…? → Past Simple.')
      ],
      exercises: [
        c('We ___ to Spain two years ago.', ['went', 'have gone', 'have been'], 'Ago → Past Simple.'),
        c('___ you ever ___ a horse?', ['Have … ridden', 'Did … ride', 'Did … ridden'], 'Досвід без часу → Present Perfect.'),
        c('She ___ her leg last winter.', ['broke', 'has broken', 'has broke'], 'Last winter → Past Simple.'),
        c('Look! Somebody ___ my sandwich!', ['has eaten', 'ate', 'eats'], 'Результат видно зараз → Present Perfect.'),
        c('Have you been to the new café? — Yes, I ___ there on Friday.', ['went', 'have gone', 'have been'], 'Деталь з часом (on Friday) → Past Simple.'),
        c('Знайди помилку: «I have visited my granny last Sunday.»', ['have visited → visited', 'last → next', 'помилки немає'], 'Last Sunday → Past Simple: visited.'),
        i('I ___ (finish) my project. Can I go out now?', ['have finished', "I've finished"], 'Результат важливий зараз → have finished.'),
        i('They ___ (move) to Lviv in 2021.', 'moved', 'In 2021 → Past Simple.')
      ]
    }
  ]
}
