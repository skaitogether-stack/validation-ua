import { c, i, o } from './build'
import type { Tense } from './types'

export const presentContinuous: Tense = {
  id: 'present-continuous',
  title: 'Present Continuous',
  ua: 'Теперішній тривалий',
  symbol: '〰️',
  level: 'A1',
  tagline: 'Дія, що відбувається прямо зараз або в цей період.',
  timeline: 'now',
  when: [
    'Дія відбувається саме зараз: Look! It is raining.',
    'Тимчасова дія в цей період: I am reading a great book this week.',
    'Домовленості на найближче майбутнє: We are meeting Ann tomorrow.'
  ],
  markers: ['now', 'right now', 'at the moment', 'Look!', 'Listen!', 'today', 'this week', 'these days'],
  forms: [
    { label: 'Ствердження', formula: '{s|I} {a|am} {v|play}{e|ing}  ·  {s|he / she / it} {a|is} {v|play}{e|ing}  ·  {s|we / you / they} {a|are} {v|play}{e|ing}', example: 'They are playing.' },
    { label: 'Заперечення', formula: "{s|I} {a|am not}  ·  {s|she} {a|isn't}  ·  {s|they} {a|aren't} + {v|play}{e|ing}", example: "She isn't playing." },
    { label: 'Питання', formula: '{a|Am} {s|I} / {a|Is} {s|she} / {a|Are} {s|they} {v|play}{e|ing}?', example: 'Are they playing?' }
  ],
  skills: [
    {
      id: 'form',
      kind: 'form',
      title: 'am / is / are + -ing',
      problem: 'Дитина пише «He playing» (без is) або «They is playing» — плутає am / is / are чи пропускає їх.',
      rule: {
        text: [
          'Present Continuous завжди складається з двох частин: am / is / are + дієслово з -ing.',
          'I → am. He / she / it (і одна людина чи річ) → is. We / you / they (і кілька) → are.',
          'Без am / is / are речення неповне: «She playing» — помилка.'
        ],
        formula: ['{s|I} {a|am} {v|read}{e|ing}', '{s|She} {a|is} {v|read}{e|ing}', '{s|They} {a|are} {v|read}{e|ing}'],
        examples: [
          { en: 'I am doing my homework.', ua: 'Я роблю домашнє (зараз).' },
          { en: 'My dad is cooking dinner.', ua: 'Тато готує вечерю (зараз).' },
          { en: 'The children are playing outside.', ua: 'Діти граються надворі (зараз).' }
        ],
        trap: 'Скорочення: I’m, he’s, she’s, it’s, we’re, they’re — це ті самі am / is / are.'
      },
      game: '«Шарада»: один показує дію без слів, інші вгадують повним реченням: «You are brushing your teeth!» Бал — лише за речення з am / is / are + -ing.',
      check: [
        c('Look! The dog ___ the ball.', ['is chasing', 'chasing', 'are chasing'], 'The dog = it → is + chasing.'),
        c('We ___ a film right now.', ['are watching', 'is watching', 'watching'], 'We → are watching.'),
        i('I ___ (read) a comic at the moment.', ['am reading', "I'm reading"], 'I → am reading.')
      ],
      exercises: [
        c('Listen! Somebody ___ .', ['is singing', 'singing', 'are singing'], 'Somebody = одна людина → is singing.'),
        c('My friends ___ football in the park now.', ['are playing', 'is playing', 'playing'], 'My friends = they → are playing.'),
        i('She ___ (talk) on the phone now.', ['is talking', "she's talking"], 'She → is talking.'),
        i('They ___ (wait) for the bus.', ['are waiting', "they're waiting"], 'They → are waiting.'),
        i('I ___ (draw) a picture right now.', ['am drawing', "I'm drawing"], 'I → am drawing.'),
        i('Виправ помилку: «He playing a computer game.»', ['He is playing a computer game', "He's playing a computer game"], 'Пропущено is: He is playing.'),
        o('My mum is working from home today', 'Мама сьогодні працює з дому.', 'Is + working, today — тимчасова дія.'),
        o('We are learning English this year', 'Цього року ми вчимо англійську.', 'Are + learning.')
      ]
    },
    {
      id: 'ing-spelling',
      kind: 'spelling',
      title: 'Правопис -ing',
      problem: 'Дитина пише «makeing», «swiming», «lieing» — не знає правил додавання -ing.',
      rule: {
        text: [
          'Зазвичай просто додаємо -ing: play → playing, read → reading.',
          'Німа -e в кінці зникає: make → making, write → writing.',
          'Короткий склад «приголосна + голосна + приголосна» — подвоюємо останню: swim → swimming, run → running, sit → sitting.',
          '-ie → -ying: lie → lying, die → dying.'
        ],
        formula: ['{v|mak}{e|ing}', '{v|swim}{e|ming}', '{v|l}{e|ying}'],
        examples: [
          { en: 'She is writing a letter.', ua: 'Вона пише листа.' },
          { en: 'They are swimming in the sea.', ua: 'Вони плавають у морі.' },
          { en: 'The cat is lying on the sofa.', ua: 'Кіт лежить на дивані.' }
        ],
        trap: 'Не подвоюємо після двох голосних і після w/x/y: read → reading, play → playing, fix → fixing.'
      },
      game: '«Дієслівний диктант на швидкість»: батьки диктують 10 дієслів, дитина пише форму з -ing. Потім сама перевіряє за правилами й ставить собі оцінку.',
      check: [
        i('make → ___', 'making', 'Німа -e зникає: making.'),
        i('swim → ___', 'swimming', 'Короткий склад — подвоюємо m: swimming.'),
        i('lie → ___', 'lying', '-ie → -ying: lying.')
      ],
      exercises: [
        i('write → ___', 'writing', 'Німа -e зникає: writing.'),
        i('run → ___', 'running', 'Подвоюємо n: running.'),
        i('play → ___', 'playing', 'Голосна + y — просто -ing.'),
        i('sit → ___', 'sitting', 'Подвоюємо t: sitting.'),
        i('dance → ___', 'dancing', 'Німа -e зникає: dancing.'),
        i('read → ___', 'reading', 'Дві голосні ea — не подвоюємо.'),
        i('get → ___', 'getting', 'Подвоюємо t: getting.'),
        i('die → ___', 'dying', '-ie → -ying: dying.'),
        c('Обери правильно написане слово:', ['shopping', 'shoping', 'shopeing'], 'Shop — короткий склад, подвоюємо p.')
      ]
    },
    {
      id: 'neg-question',
      kind: 'form',
      title: 'Заперечення й питання',
      problem: "Дитина пише «Do you playing?» або «She don't sleeping» — змішує правила Present Simple і Present Continuous.",
      rule: {
        text: [
          'У Present Continuous помічник — це am / is / are. Do / does тут НЕ використовуємо.',
          "Заперечення: додаємо not: I'm not, she isn't, they aren't + -ing.",
          'Питання: am / is / are виходить на початок: Are you listening? What is she doing?'
        ],
        formula: ["{s|She} {a|isn't} {v|sleep}{e|ing}", '{a|Are} {s|you} {v|listen}{e|ing}?', '{x|What} {a|is} {s|he} {v|do}{e|ing}?'],
        examples: [
          { en: "I'm not sleeping, I'm thinking!", ua: 'Я не сплю, я думаю!' },
          { en: 'Is it raining? — Yes, it is.', ua: 'Іде дощ? — Так.' },
          { en: 'What are you doing?', ua: 'Що ти робиш?' }
        ],
        trap: '«Do you watching TV?» — помилка. Do + -ing не буває разом. Правильно: Are you watching TV?'
      },
      game: '«Що робить…?» Дивіться вікно чи фото з телефону. Дитина ставить питання (What is that man doing? Is the dog running?), батьки відповідають і навпаки.',
      check: [
        c('___ you listening to me?', ['Are', 'Do', 'Is'], 'Питання в Present Continuous — з are: Are you listening?'),
        i("Зроби заперечення: «She is sleeping.»", ["She isn't sleeping", 'She is not sleeping', "She's not sleeping"], "Is + not: She isn't sleeping."),
        o('What are you doing now', 'Що ти зараз робиш?', 'What + are + you + doing.')
      ],
      exercises: [
        c('___ your brother playing a game now?', ['Is', 'Does', 'Are'], 'Your brother = he → Is.'),
        c("They ___ watching TV. They're reading.", ["aren't", "don't", "isn't"], "They → aren't."),
        i('Зроби питання: «He is cooking.»', ['Is he cooking'], 'Is виходить на початок.'),
        i("Зроби заперечення: «I am crying.»", ["I'm not crying", 'I am not crying'], "I am not → I'm not."),
        c('Яке питання правильне?', ['Where are you going?', 'Where do you going?', 'Where you are going?'], 'Where + are + you + going.'),
        c('Is it snowing? — No, it ___ .', ["isn't", "doesn't", "aren't"], "Коротка відповідь: No, it isn't."),
        o('Why is the baby crying', 'Чому малюк плаче?', 'Why + is + the baby + crying.'),
        o("We aren't going to school today", 'Ми сьогодні не йдемо до школи.', "We → aren't going.")
      ]
    },
    {
      id: 'contrast',
      kind: 'contrast',
      title: 'Present Simple чи Present Continuous?',
      problem: 'Дитина знає обидві форми, але не може обрати: «I watch TV now», «She is going to school every day».',
      rule: {
        text: [
          'Постав собі запитання: «Це відбувається саме зараз (〰️) — чи це звичка / факт (• • •)?»',
          'Every day, usually, often, on Mondays → Present Simple. Now, at the moment, Look!, Listen! → Present Continuous.',
          'Дієслова стану (like, love, hate, want, know, understand, need) зазвичай НЕ вживаються з -ing: I want (а не I am wanting).'
        ],
        examples: [
          { en: 'I usually walk to school, but today I am taking the bus.', ua: 'Зазвичай я ходжу пішки, але сьогодні їду автобусом.' },
          { en: 'She plays the piano. Listen! She is playing now.', ua: 'Вона грає на піаніно (вміє). Слухай! Вона грає зараз.' },
          { en: 'I know the answer.', ua: 'Я знаю відповідь. (не I am knowing)' }
        ],
        trap: 'Без слів-підказок орієнтуйся на зміст: «Shh! The baby ___» — це зараз, тому is sleeping.'
      },
      game: '«Звичайний день і сьогодні»: дитина розповідає, що вона зазвичай робить у суботу (I usually…), а потім — що робить саме зараз (Now I am…). Батьки ловлять помилки — за кожну спійману помилку бал батькам, за чисту розповідь — дитині.',
      check: [
        c('I ___ my homework now.', ['am doing', 'do', 'does'], 'Now → Present Continuous.'),
        c('She ___ to school by bus every day.', ['goes', 'is going', 'go'], 'Every day → Present Simple.'),
        c('I ___ what you mean.', ['understand', 'am understanding', 'understanding'], 'Understand — дієслово стану, без -ing.')
      ],
      exercises: [
        c('Look! It ___ .', ['is snowing', 'snows', 'snow'], 'Look! → дія зараз.'),
        c('It often ___ here in winter.', ['snows', 'is snowing', 'snow'], 'Often → звичка, Present Simple.'),
        c('My dad ___ a new car. He saved money for a year.', ['wants', 'is wanting', 'want'], 'Want — дієслово стану.'),
        c('Shh! Grandpa ___ .', ['is sleeping', 'sleeps', 'sleep'], 'Shh! — він спить зараз.'),
        c('We ___ English on Mondays and Wednesdays.', ['have', 'are having', 'has'], 'On Mondays — розклад, Present Simple.'),
        c('What ___ you ___ ? — I am drawing.', ['are … doing', 'do … do', 'does … do'], 'Відповідь у Present Continuous → і питання теж.'),
        c('He usually ___ jeans, but today he ___ a suit.', ['wears … is wearing', 'is wearing … wears', 'wears … wears'], 'Usually → Simple; today (тимчасово) → Continuous.'),
        i('Listen! Someone ___ (knock) at the door.', ['is knocking', "someone's knocking"], 'Listen! → is knocking.'),
        i('Cats ___ (not / like) water.', ["don't like", 'do not like'], 'Факт про котів + дієслово стану → Present Simple.')
      ]
    }
  ]
}
