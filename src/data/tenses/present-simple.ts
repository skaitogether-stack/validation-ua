import { c, i, o } from './build'
import type { Tense } from './types'

export const presentSimple: Tense = {
  id: 'present-simple',
  title: 'Present Simple',
  ua: 'Теперішній простий',
  symbol: '• • •',
  level: 'A1',
  tagline: 'Звички, факти, розклад: те, що буває завжди або регулярно.',
  timeline: 'habit',
  when: [
    'Звички й регулярні дії: I go to school every day.',
    'Факти й загальні істини: Water boils at 100 °C.',
    'Розклад: The bus leaves at 8:15.',
    'Вподобання й стани: I like pizza. She knows the answer.'
  ],
  markers: ['always', 'usually', 'often', 'sometimes', 'never', 'every day / week', 'on Mondays', 'twice a week'],
  forms: [
    { label: 'Ствердження', formula: '{s|I / you / we / they} {v|play}  ·  {s|he / she / it} {v|play}{e|s}', example: 'She plays tennis.' },
    { label: 'Заперечення', formula: "{s|I / you / we / they} {a|don't} {v|play}  ·  {s|he / she / it} {a|doesn't} {v|play}", example: "He doesn't play tennis." },
    { label: 'Питання', formula: '{a|Do} {s|you / we / they} {v|play}?  ·  {a|Does} {s|he / she / it} {v|play}?', example: 'Does she play tennis?' }
  ],
  skills: [
    {
      id: 'meaning',
      kind: 'meaning',
      title: 'Коли вживати Present Simple',
      problem: 'Дитина знає, як утворити речення, але не розуміє, коли потрібен саме цей час: плутає звичку з дією «прямо зараз».',
      rule: {
        text: [
          'Present Simple — це «точки, що повторюються»: те, що буває регулярно, завжди або взагалі є правдою.',
          'Перевір себе запитанням: «Це звичка, факт чи розклад?» Якщо так — Present Simple. Якщо дія відбувається саме зараз, у цю хвилину — це вже Present Continuous.',
          'Слова-підказки (always, usually, every day) допомагають, але їх може й не бути: «I like apples» — теж Present Simple, бо це факт про мене.'
        ],
        examples: [
          { en: 'I get up at 7 every day.', ua: 'Я встаю о 7 щодня. (звичка)' },
          { en: 'Cats like fish.', ua: 'Коти люблять рибу. (факт)' },
          { en: 'The film starts at 6 p.m.', ua: 'Фільм починається о 18:00. (розклад)' }
        ],
        trap: 'Український «теперішній час» = і Present Simple, і Present Continuous. «Я граю» може означати «I play» (взагалі) або «I am playing» (зараз).'
      },
      game: '«Звичка чи зараз?» Батьки показують дію (наприклад, чистять зуби) і кажуть: «Every day I…» або «Look! I…». Дитина закінчує речення у правильному часі. Потім мінятися ролями.',
      check: [
        c('Яке речення про звичку?', ['I walk my dog every morning.', 'I am walking my dog now.', 'Look! I am walking my dog.'], 'Every morning — це регулярна дія, звичка. Тому Present Simple: I walk.'),
        c('My brother ___ football on Saturdays.', ['plays', 'is playing', 'play'], 'On Saturdays = щосуботи, регулярно. Він — he, тому plays.'),
        c('Water ___ at 100 degrees.', ['boils', 'is boiling', 'boil'], 'Це науковий факт, він правдивий завжди. Факти — Present Simple.')
      ],
      exercises: [
        c('Обери речення, де потрібен Present Simple:', ['Ми їздимо до бабусі щонеділі.', 'Подивись, пес спить!', 'Зараз я роблю домашнє.'], 'Щонеділі — регулярна дія. Інші дві дії відбуваються саме зараз.'),
        c('The sun ___ in the east.', ['rises', 'is rising', 'rise'], 'Факт про природу — Present Simple. The sun = it → rises.'),
        c('Our lessons ___ at 8:30.', ['start', 'are starting', 'starts'], 'Розклад — Present Simple. Lessons = they → start (без -s).'),
        c('I ___ chocolate ice cream. It is my favourite.', ['love', 'am loving', 'loves'], 'Вподобання — Present Simple. I → love.'),
        c('Яке слово-підказка підходить для Present Simple?', ['usually', 'now', 'at the moment'], 'Usually (зазвичай) говорить про звичку. Now і at the moment — про «зараз».'),
        c('My mum ___ in a hospital. She is a nurse.', ['works', 'is working', 'work'], 'Це постійна робота, факт про маму, а не дія в цю хвилину.'),
        c('Без слів-підказок: «Penguins ___ fly.»', ["don't", "aren't", "doesn't"], 'Факт про пінгвінів (вони — they) → don\'t fly.'),
        c('Яке речення НЕ про звичку чи факт?', ['Shh! The baby is sleeping.', 'Babies sleep a lot.', 'My cat sleeps on my bed.'], 'Shh! — дія відбувається саме зараз. Це Present Continuous.')
      ]
    },
    {
      id: 'be-do',
      kind: 'form',
      title: 'am / is / are чи звичайне дієслово',
      problem: 'Типова помилка «I am play», «She is like pizza»: дитина ставить am/is/are там, де вони не потрібні.',
      rule: {
        text: [
          'В англійському реченні завжди є дієслово. Якщо іншого дієслова немає — ставимо am / is / are: I am 12. She is a pupil. They are at home.',
          'Якщо є звичайне дієслово (play, like, go, live) — am / is / are НЕ потрібні: I play. She likes. They live.',
          'Правило «одне дієслово-помічник»: не можна разом am + play, is + like.'
        ],
        formula: ['{s|I} {a|am} 12.  ·  {s|I} {v|play} football.', '{s|She} {a|is} a teacher.  ·  {s|She} {v|work}{e|s} at school.'],
        examples: [
          { en: 'I am hungry.', ua: 'Я голодний. (немає іншого дієслова → am)' },
          { en: 'I eat a lot.', ua: 'Я багато їм. (є дієслово eat → am не треба)' },
          { en: 'He is from Lviv. He lives in Kyiv.', ua: 'Він зі Львова. Він живе в Києві.' }
        ],
        trap: '«I am go to school» — неправильно! Або «I go to school» (звичка), або «I am going to school» (зараз, з -ing).'
      },
      game: '«Дві коробки»: на картках слова (hungry, play, 12 years old, like, at home, live). Дитина розкладає їх на дві коробки: «потрібно am/is/are» і «не потрібно». Потім складає речення про себе.',
      check: [
        c('I ___ football every day.', ['play', 'am play', 'am plays'], 'Є дієслово play, тому am не потрібне.'),
        c('She ___ a good student.', ['is', 'does', '—'], 'Немає іншого дієслова — потрібне is.'),
        c('Яке речення правильне?', ['They live in Odesa.', 'They are live in Odesa.', 'They are lives in Odesa.'], 'Live — дієслово, тому are не треба.')
      ],
      exercises: [
        c('My dad ___ coffee every morning.', ['drinks', 'is drink', 'is drinks'], 'Є дієслово drink → без is. Dad = he → drinks.'),
        c('We ___ in the 7th form.', ['are', 'do', '—'], 'Немає іншого дієслова → are.'),
        c('Яке речення правильне?', ['I like cats.', 'I am like cats.', 'I am likes cats.'], 'Like — дієслово, am зайве.'),
        c('He ___ tired today.', ['is', 'does', '—'], 'Tired — це не дієслово, а стан. Потрібне is.'),
        i('Виправ помилку: «She is speak English.»', ['She speaks English'], 'Is зайве, бо є дієслово speak. She → speaks.'),
        i('Виправ помилку: «I am go to school by bus.»', ['I go to school by bus'], 'Am зайве: I go.'),
        c('My friends ___ from Poland.', ['are', 'do', '—'], 'From Poland — не дієслово → are.'),
        o('My sister is ten and she likes dogs', 'Моїй сестрі десять, і вона любить собак.', 'Is — бо «ten» не дієслово; likes — звичайне дієслово з -s.')
      ]
    },
    {
      id: 's-ending',
      kind: 'spelling',
      title: 'Закінчення -s у he / she / it',
      problem: 'Дитина забуває -s після he / she / it (He play) або не знає, коли писати -es / -ies.',
      rule: {
        text: [
          'Після he, she, it (і після одного предмета чи людини: my mum, the cat) до дієслова додаємо -s: play → plays.',
          'Після -s, -sh, -ch, -x, -o додаємо -es: watch → watches, go → goes, do → does.',
          'Приголосна + y → -ies: study → studies. Але голосна + y → просто -s: play → plays.',
          'Особливе дієслово: have → has.'
        ],
        formula: ['{s|he / she / it} {v|play}{e|s}', '{s|he / she / it} {v|watch}{e|es}', '{s|he / she / it} {v|stud}{e|ies}'],
        examples: [
          { en: 'My brother watches cartoons.', ua: 'Мій брат дивиться мультики.' },
          { en: 'She studies English.', ua: 'Вона вивчає англійську.' },
          { en: 'The cat has green eyes.', ua: 'У кота зелені очі.' }
        ],
        trap: 'Mum and dad (вони — they) → work, без -s. -s лише коли «він / вона / воно».'
      },
      game: '«Змійка -s»: батьки називають підмет і дієслово (my dog + run). Дитина каже речення, і за кожне правильне -s отримує «сегмент змійки» (кубик, ґудзик). Хто зібрав змійку з 10 сегментів — переміг.',
      check: [
        i('She ___ (watch) TV in the evening.', 'watches', 'Після -ch додаємо -es: watches.'),
        i('My brother ___ (study) at university.', 'studies', 'Приголосна + y → -ies: studies.'),
        c('Tom ___ a new bike.', ['has', 'have', 'haves'], 'Have для he/she/it змінюється на has.')
      ],
      exercises: [
        i('He ___ (go) to the gym on Fridays.', 'goes', 'Go закінчується на -o → goes.'),
        i('My cat ___ (sleep) a lot.', 'sleeps', 'My cat = it → sleeps.'),
        i('Anna ___ (play) the piano.', 'plays', 'Голосна a + y → просто -s: plays.'),
        i('Dad ___ (fix) everything at home.', 'fixes', 'Після -x → -es: fixes.'),
        i('The baby ___ (cry) at night.', 'cries', 'Приголосна r + y → -ies: cries.'),
        c('My parents ___ in a bank.', ['work', 'works', 'workes'], 'My parents = they → без -s.'),
        i('She ___ (do) her homework after dinner.', 'does', 'Do → does.'),
        i('He ___ (have) two sisters.', 'has', 'Have → has.'),
        c('Обери правильне:', ['She washes the dishes.', 'She washs the dishes.', 'She wash the dishes.'], 'Після -sh → -es: washes.')
      ]
    },
    {
      id: 'negative',
      kind: 'form',
      title: "Заперечення: don't / doesn't",
      problem: "Дитина пише «He don't like», «She doesn't likes» або «I not play» — не знає допоміжних don't / doesn't.",
      rule: {
        text: [
          "Щоб сказати «не», потрібен помічник: don't (do not) або doesn't (does not).",
          "I / you / we / they → don't. He / she / it → doesn't.",
          "Головне: doesn't «забирає» собі -s, тому дієслово після нього — без -s: She doesn't like (а не likes)."
        ],
        formula: ["{s|I / you / we / they} {a|don't} {v|like}", "{s|he / she / it} {a|doesn't} {v|like}"],
        examples: [
          { en: "I don't eat meat.", ua: 'Я не їм м’ясо.' },
          { en: "My dad doesn't drink coffee.", ua: 'Мій тато не п’є каву.' },
          { en: "They don't live here.", ua: 'Вони тут не живуть.' }
        ],
        trap: "«He doesn't plays» — подвійне -s. Запам’ятай: doesn't уже має «s», дієслову воно не потрібне."
      },
      game: '«Неправда!» Батьки кажуть неправдиві речення про членів родини: «Granny plays computer games». Дитина заперечує: «No! Granny doesn’t play computer games» і додає правду: «She reads books».',
      check: [
        c('He ___ like broccoli.', ["doesn't", "don't", 'not'], "He → doesn't."),
        c('Яке речення правильне?', ["She doesn't speak French.", "She doesn't speaks French.", "She don't speak French."], "Після doesn't дієслово без -s."),
        i("Зроби заперечення: «We watch TV in the morning.»", ["We don't watch TV in the morning"], "We → don't + watch.")
      ],
      exercises: [
        c('I ___ like horror films.', ["don't", "doesn't", 'am not'], "I → don't."),
        c('My cat ___ eat vegetables.', ["doesn't", "don't", "isn't"], "My cat = it → doesn't."),
        i('Зроби заперечення: «Tom plays chess.»', ["Tom doesn't play chess"], "Tom = he → doesn't play (s пішло в doesn't)."),
        i('Зроби заперечення: «They live near the school.»', ["They don't live near the school"], "They → don't live."),
        i('Зроби заперечення: «She goes to bed late.»', ["She doesn't go to bed late"], "Goes → doesn't go."),
        c('Знайди помилку: «My friend don’t like maths.»', ["don't → doesn't", 'like → likes', 'помилки немає'], "My friend = he/she → doesn't."),
        o("My brother doesn't do his homework", 'Мій брат не робить домашнє завдання.', "Doesn't + do (без -es)."),
        o("We don't have a dog", 'У нас немає собаки.', "We → don't have.")
      ]
    },
    {
      id: 'question',
      kind: 'form',
      title: 'Питання: Do / Does …?',
      problem: 'Дитина питає «You like pizza?» або «Where you live?» — пропускає do/does чи ставить -s двічі (Does he likes?).',
      rule: {
        text: [
          'Питання починається з помічника: Do (I / you / we / they) або Does (he / she / it).',
          'Порядок: (питальне слово) + Do/Does + хто + дієслово? Where do you live?',
          'Does «забирає» -s: Does she like…? (а не likes).',
          "Короткі відповіді: Yes, I do. / No, I don't. Yes, she does. / No, she doesn't."
        ],
        formula: ['{a|Do} {s|you} {v|like} pizza?', '{x|Where} {a|does} {s|she} {v|live}?'],
        examples: [
          { en: 'Do you have a pet? — Yes, I do.', ua: 'У тебе є домашній улюбленець? — Так.' },
          { en: 'Does your mum cook? — No, she doesn’t.', ua: 'Твоя мама готує? — Ні.' },
          { en: 'What time do you get up?', ua: 'О котрій ти встаєш?' }
        ],
        trap: '«Where you live?» — без помічника питання не працює. Завжди: Where DO you live?'
      },
      game: '«Інтерв’ю для блогу»: дитина — журналіст, бере інтерв’ю у батьків (Do you like…? What time do you…? Does granny…?). Записати 5 питань і відповідей. Потім навпаки.',
      check: [
        c('___ your sister play the guitar?', ['Does', 'Do', 'Is'], 'Your sister = she → Does.'),
        o('Where do you live', 'Де ти живеш?', 'Питальне слово + do + you + дієслово.'),
        c('Яке питання правильне?', ['Does he like football?', 'Does he likes football?', 'Do he like football?'], 'Does + he + like (без -s).')
      ],
      exercises: [
        c('___ you speak English?', ['Do', 'Does', 'Are'], 'You → Do.'),
        c('___ your dog bark at night?', ['Does', 'Do', 'Is'], 'Your dog = it → Does.'),
        i('Зроби питання: «She likes music.»', ['Does she like music'], 'Does + she + like (s пішло в does).'),
        i('Зроби питання: «They play basketball.»', ['Do they play basketball'], 'Do + they + play.'),
        o('What time does the shop open', 'О котрій відчиняється магазин?', 'What time + does + the shop + open.'),
        o('How often do you clean your room', 'Як часто ти прибираєш у кімнаті?', 'How often + do + you + clean.'),
        c('Does your brother like games? — Yes, he ___.', ['does', 'do', 'likes'], 'Коротка відповідь повторює помічник: Yes, he does.'),
        c('Do you have a phone? — No, I ___.', ["don't", "doesn't", 'not'], "No, I don't.")
      ]
    }
  ]
}
