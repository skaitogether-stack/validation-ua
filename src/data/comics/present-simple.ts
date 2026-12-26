import type { Comic } from './types'

// «Загін Every Day» — комікс про Present Simple. Сценарій і план усіх епізодів:
// docs/comics/present-simple-superheroes.md. Тут — пролог і епізоди 1–3.

export const presentSimpleComic: Comic = {
  tenseId: 'present-simple',
  title: 'Загін Every Day',
  tagline: 'Супергерої рятують місто, де все відбувається за розкладом. Твоя зброя — Present Simple!',
  episodes: [
    {
      id: 'prologue',
      label: 'Пролог',
      title: 'Місто за розкладом',
      subtitle: 'Знайомство з героями',
      icon: '🌅',
      steps: [
        {
          type: 'panel',
          caption: 'Дейлівіль. Тут усе відбувається вчасно.',
          bg: 'sunrise',
          actors: [{ emoji: '☀️', dots: true }, { emoji: '🏙️' }],
          bubbles: [{ by: 0, en: 'The sun rises at six.' }]
        },
        {
          type: 'panel',
          caption: 'Щоранку пекар пече хліб.',
          bg: 'bakery',
          actors: [{ emoji: '🧑‍🍳', name: 'Baker', dots: true }, { emoji: '🥖' }],
          bubbles: [{ by: 0, en: 'I bake bread every morning.' }]
        },
        {
          type: 'panel',
          caption: 'Автобус ніколи не запізнюється.',
          bg: 'street',
          actors: [{ emoji: '🚌', dots: true }, { emoji: '🕗', small: true }],
          bubbles: [{ by: 0, en: 'The bus leaves at 8:15.' }]
        },
        {
          type: 'panel',
          caption: 'А це Тім. І в нього незвичайний годинник.',
          bg: 'school',
          actors: [{ hero: 'tim', dots: true }, { emoji: '🏫' }],
          bubbles: [{ by: 0, en: 'I go to school every day.' }]
        },
        {
          type: 'find',
          title: 'Знайди • • •',
          voice: 'Годинник Тіма бачить три точки над тим, що повторюється. Знайди всі точки!',
          scenes: [
            { bg: 'sunrise', emoji: '☀️', en: 'The sun rises at six.', x: 70, y: 18 },
            { bg: 'bakery', emoji: '🧑‍🍳', en: 'I bake bread every morning.', x: 22, y: 70 },
            { bg: 'street', emoji: '🚌', en: 'The bus leaves at 8:15.', x: 78, y: 72 },
            { bg: 'school', emoji: '🧒', en: 'I go to school every day.', x: 20, y: 20 }
          ]
        },
        {
          type: 'panel',
          caption: 'Аж раптом…',
          bg: 'villain',
          effect: 'glitch',
          actors: [{ hero: 'mrnow' }, { hero: 'glitch', small: true }],
          bubbles: [{ by: 0, en: 'No more "every day"! Only NOW!', shout: true }]
        },
        {
          type: 'panel',
          caption: 'Now-промінь заморожує всіх посеред дії.',
          bg: 'frozen',
          effect: 'ray',
          actors: [{ emoji: '🧑‍🍳', frozen: true }, { emoji: '🐕', frozen: true }, { emoji: '🚌', frozen: true }],
          bubbles: []
        },
        {
          type: 'panel',
          caption: 'Але на даху вже чекає загін!',
          bg: 'roof',
          effect: 'flash',
          actors: [{ hero: 'tim' }, { hero: 'spark' }, { hero: 'dobot' }, { hero: 'bee' }],
          bubbles: [{ by: 0, en: 'Every Day Squad, go!', shout: true }]
        },
        {
          type: 'meet',
          title: 'Познайомся із загоном',
          heroes: ['tim', 'spark', 'dobot', 'bee']
        },
        {
          type: 'reward',
          title: 'Ти в загоні!',
          text: 'Альбом героїв відкрито. За кожен епізод ти отримуватимеш нову картку.'
        }
      ]
    },
    {
      id: 'frozen-city',
      label: 'Епізод 1',
      title: 'Заморожене місто',
      subtitle: 'Звичка чи «зараз»?',
      icon: '🧊',
      skillId: 'meaning',
      steps: [
        {
          type: 'panel',
          caption: 'Ранок після атаки. Дейлівіль завмер.',
          bg: 'frozen',
          actors: [{ hero: 'tim' }, { emoji: '🧑‍🍳', frozen: true }, { emoji: '🐕', frozen: true }],
          bubbles: [{ by: 0, en: 'Oh no! Everybody is frozen!' }]
        },
        {
          type: 'panel',
          caption: 'Годинник розморожує, якщо сказати, що людина робить ЩОДНЯ.',
          bg: 'frozen',
          actors: [{ hero: 'tim' }, { emoji: '⌚' }],
          bubbles: [{ by: 0, en: 'My watch can help!' }]
        },
        {
          type: 'power',
          hero: 'tim',
          title: 'Суперсила Тіма: • • • чи ⏱️',
          lines: [
            { icon: '🔁', text: 'Звичка, факт, розклад — повторюється • • •' },
            { icon: '⏱️', text: 'Прямо зараз, у цю мить — це інший час' },
            { icon: '🔓', text: 'Розморожує тільки • • •' }
          ],
          examples: [
            { en: 'I go to school every day.', ua: 'звичка • • •' },
            { en: 'Look! I am running!', ua: 'прямо зараз ⏱️' }
          ]
        },
        {
          type: 'sort',
          title: 'Щодня чи зараз?',
          voice: 'Перетягни картку в потрібну капсулу: щодня чи прямо зараз.',
          hero: 'tim',
          bins: [
            { id: 'habit', icon: '🔁', label: 'EVERY DAY', color: 'sky', wrong: 'Тут є «every…», «on Saturdays» — це повторюється. Це звичка!' },
            { id: 'now', icon: '⏱️', label: 'NOW', color: 'rose', wrong: '«Look!», «Shh!», «now» — це відбувається прямо зараз!' }
          ],
          items: [
            { emoji: '🪥', en: 'He brushes his teeth every morning.', bin: 'habit' },
            { emoji: '🏃‍♀️', en: 'Look! She is running!', bin: 'now' },
            { emoji: '🚌', en: 'The bus comes at 8:15.', bin: 'habit' },
            { emoji: '👶', en: 'Shh! The baby is sleeping.', bin: 'now' },
            { emoji: '⚽', en: 'We play football on Saturdays.', bin: 'habit' },
            { emoji: '🐶', en: 'Look! The dog is eating my ice cream!', bin: 'now' },
            { emoji: '📚', en: 'I read books every evening.', bin: 'habit' },
            { emoji: '🌧️', en: 'It is raining now.', bin: 'now' }
          ]
        },
        {
          type: 'panel',
          caption: 'Тепер — до замороженого пекаря.',
          bg: 'bakery',
          actors: [{ hero: 'tim' }, { emoji: '🧑‍🍳', frozen: true }],
          bubbles: [{ by: 0, en: 'What does he do every day?' }]
        },
        {
          type: 'pick',
          title: 'Розморозь мешканців',
          voice: 'Обери, що мешканець робить щодня. Тоді лід розтане!',
          items: [
            {
              emoji: '🧑‍🍳',
              name: 'Пекар',
              options: ['I bake bread every day.', 'I am baking bread now.'],
              explain: '«now» — це прямо зараз. Лід тане тільки від звички: every day.'
            },
            {
              emoji: '📮',
              name: 'Листоноша',
              options: ['I bring letters every morning.', 'I am bringing letters now.'],
              explain: 'Every morning — щоранку, це звичка • • •.'
            },
            {
              emoji: '👩‍🏫',
              name: 'Вчителька',
              options: ['I teach children every day.', 'I am teaching now.'],
              explain: 'Every day — щодня. Обирай речення зі звичкою.'
            },
            {
              emoji: '🧑‍🚒',
              name: 'Пожежник',
              options: ['I help people every day.', 'I am helping a cat now.'],
              explain: '«now» — це одна мить. Потрібне те, що повторюється.'
            },
            {
              emoji: '🐕',
              name: 'Пес Рекс',
              options: ['I walk in the park every evening.', 'I am walking in the park now.'],
              explain: 'Every evening — щовечора, звичка • • •.'
            }
          ]
        },
        {
          type: 'panel',
          caption: 'На даху з’являється Глючок.',
          bg: 'roof',
          effect: 'glitch',
          actors: [{ hero: 'glitch' }, { hero: 'tim' }],
          bubbles: [
            { by: 0, en: 'Look! I am running now! Ha-ha!', shout: true },
            { by: 1, en: 'That is NOW. Not a habit!' }
          ]
        },
        {
          type: 'panel',
          caption: 'На допомогу прилітає Спарк.',
          bg: 'sky',
          actors: [{ hero: 'spark' }, { hero: 'tim' }],
          bubbles: [{ by: 0, en: 'Catch the habit words, Tim!' }]
        },
        {
          type: 'catch',
          title: 'Сітка для слів-підказок',
          voice: 'Лови тільки слова звичок! Слова про «зараз» не чіпай.',
          good: ['always', 'usually', 'every day', 'often', 'on Mondays', 'never', 'every week', 'sometimes'],
          bad: ['now', 'right now', 'at the moment', 'Look!', 'Listen!'],
          goal: 6,
          seconds: 40,
          wrong: 'Ха! Це слово про «зараз»!'
        },
        {
          type: 'panel',
          caption: 'Бі знає секрет: підказок буває й не видно.',
          bg: 'street',
          actors: [{ hero: 'bee' }, { emoji: '🐟', dots: true }],
          bubbles: [{ by: 0, en: 'Fish swim. It is a fact!' }]
        },
        {
          type: 'sort',
          title: 'Правда про світ',
          voice: 'Факти — це теж Present Simple. Правда чи неправда?',
          hero: 'bee',
          bins: [
            { id: 'false', icon: '❌', label: 'НЕПРАВДА', color: 'rose', wrong: 'Ха! Це неправда.' },
            { id: 'true', icon: '✅', label: 'ПРАВДА', color: 'emerald', wrong: 'Насправді це правда! Це факт про світ.' }
          ],
          items: [
            { emoji: '🐟', en: 'Fish swim.', bin: 'true' },
            { emoji: '🐈', en: 'Cats bark.', bin: 'false', after: 'Cats meow!' },
            { emoji: '🐧', en: 'Penguins fly.', bin: 'false', after: 'Penguins swim!' },
            { emoji: '🐄', en: 'Cows give milk.', bin: 'true' },
            { emoji: '🐝', en: 'Bees make honey.', bin: 'true', after: "That's me!" },
            { emoji: '🐒', en: 'Monkeys eat stones.', bin: 'false', after: 'Monkeys eat bananas!' }
          ]
        },
        {
          type: 'quiz',
          title: 'Без підказок',
          voice: 'Тут немає слів-підказок. Подумай: це звичка, факт чи прямо зараз?',
          hero: 'bee',
          items: [
            { emoji: '💧', prompt: 'Water ___ at 100 °C.', options: ['boils', 'is boiling', 'boil'], explain: 'Це факт, він правдивий завжди.' },
            { emoji: '🔔', prompt: 'Our lessons ___ at 8:30.', options: ['start', 'are starting', 'starts'], explain: 'Розклад — Present Simple. Lessons = they → start.' },
            { emoji: '🍫', prompt: 'I ___ chocolate. It is my favourite!', options: ['love', 'am loving', 'loves'], explain: 'Те, що ти любиш, — це факт про тебе.' },
            { emoji: '👶', prompt: 'Shh! The baby ___.', options: ['is sleeping', 'sleeps', 'sleep'], explain: '«Shh!» — малюк спить прямо зараз ⏱️.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Глючок тікає до Містера Зараз!',
          bg: 'villain',
          effect: 'glitch',
          actors: [{ hero: 'tim' }, { hero: 'glitch' }],
          bubbles: [
            { by: 0, en: 'Stop, Glitch!', shout: true },
            { by: 1, en: 'Answer fast! Ha-ha!' }
          ]
        },
        {
          type: 'quiz',
          title: 'Злови Глючка!',
          voice: 'Кожна правильна відповідь — удар по Глючку!',
          hero: 'tim',
          boss: 'glitch',
          items: [
            { emoji: '🏫', prompt: 'Tim ___ to school every day.', options: ['goes', 'is going', 'go'], explain: 'Every day — звичка.' },
            { emoji: '👾', prompt: 'Look! The Glitch ___ away!', options: ['is running', 'runs', 'run'], explain: '«Look!» — це прямо зараз ⏱️.' },
            { emoji: '🥖', prompt: 'The baker ___ bread every morning.', options: ['bakes', 'is baking', 'bake'], explain: 'Every morning — звичка.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Місто знову живе за розкладом. Але Містер Зараз ще на волі…',
          bg: 'sunrise',
          effect: 'thaw',
          actors: [{ emoji: '🧑‍🍳', dots: true }, { hero: 'tim', dots: true }, { emoji: '🐕', dots: true }],
          bubbles: [{ by: 0, en: 'Thank you, Tim! We are free!' }]
        },
        {
          type: 'reward',
          card: 'tim',
          title: 'Картка героя: Тім Таймер',
          text: 'Тепер ти бачиш • • •: звичка, факт і розклад — це Present Simple.'
        }
      ]
    },
    {
      id: 'busy-bee',
      label: 'Епізод 2',
      title: 'Бджілка Бі і зайві помічники',
      subtitle: 'am / is / are чи дія?',
      icon: '🐝',
      skillId: 'be-do',
      steps: [
        {
          type: 'panel',
          caption: 'Дейлівіль знову живе за розкладом. Але Бі ледве літає…',
          bg: 'garden',
          actors: [{ hero: 'bee' }, { emoji: '🌻', small: true }],
          bubbles: [{ by: 0, en: 'Too many sentences! I am tired!' }]
        },
        {
          type: 'panel',
          caption: 'Глючки-Зайвуни обклеїли місто плакатами з помилками.',
          bg: 'street',
          effect: 'glitch',
          actors: [{ hero: 'glitch', name: 'Зайвун' }, { emoji: '🪧' }],
          bubbles: [{ by: 0, en: 'I am play football! Ha-ha!', shout: true }]
        },
        {
          type: 'panel',
          caption: 'Зайвуни кличуть Бі в кожне речення. Навіть туди, де вона не потрібна.',
          bg: 'street',
          actors: [{ hero: 'tim' }, { hero: 'bee' }],
          bubbles: [
            { by: 0, en: '"Play" is an action. No Bee here!' },
            { by: 1, en: 'Yes! I can rest!' }
          ]
        },
        {
          type: 'panel',
          caption: 'А тут дії немає — і речення падає!',
          bg: 'bakery',
          actors: [{ hero: 'tim' }, { hero: 'bee' }],
          bubbles: [
            { by: 0, en: 'I… hungry? Something is missing!' },
            { by: 1, en: 'No action? Call Bee! I am hungry!', shout: true }
          ]
        },
        {
          type: 'power',
          hero: 'bee',
          title: 'Суперсила Бі: am / is / are',
          lines: [
            { icon: '⚽', text: 'Є дія (play, like, live) — Бі відпочиває' },
            { icon: '😋', text: 'Немає дії (hungry, ten, at home) — клич Бі!' },
            { icon: '🐝', text: 'I → am · he, she, it → is · you, we, they → are' }
          ],
          examples: [
            { en: 'I play football.', ua: 'є дія — без Бі' },
            { en: 'I am hungry.', ua: 'немає дії — з Бі' }
          ]
        },
        {
          type: 'slot',
          title: 'Куди летить Бі?',
          voice: 'Перетягни Бі в пропуск, якщо в реченні немає дії. Якщо дія є — відправ Бі у вулик відпочивати.',
          hero: 'bee',
          token: { emoji: '🐝', label: 'Бі' },
          home: { icon: '🍯', label: 'Вулик: Бі не потрібна' },
          items: [
            { emoji: '😋', prompt: 'I ___ hungry.', fill: 'am', explain: 'Hungry — це не дія. Без Бі речення падає!' },
            { emoji: '🍕', prompt: 'I ___ eat pizza.', explain: '«Eat» — це дія. Бі тут зайва, хай відпочиває!' },
            { emoji: '🎂', prompt: 'She ___ ten years old.', fill: 'is', explain: 'Ten years old — не дія. Клич Бі!' },
            { emoji: '🏡', prompt: 'We ___ live in Dailyville.', explain: '«Live» — це дія. Бі не потрібна.' },
            { emoji: '🐈', prompt: 'The cat ___ at home.', fill: 'is', explain: 'At home — це не дія. Потрібна Бі!' },
            { emoji: '♟️', prompt: 'They ___ play chess.', explain: '«Play» — це дія. Бі — у вулик!' },
            { emoji: '🤝', prompt: 'You ___ my friend.', fill: 'are', explain: 'My friend — не дія. Бі потрібна!' },
            { emoji: '🍎', prompt: 'Tim ___ likes apples.', explain: '«Likes» — це дія. Бі тут зайва.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Тім знаходить плакати Зайвунів.',
          bg: 'street',
          effect: 'glitch',
          actors: [{ hero: 'tim' }, { hero: 'glitch', name: 'Зайвун' }],
          bubbles: [
            { by: 1, en: 'My posters are the best! Ha-ha!', shout: true },
            { by: 0, en: "Let's tear them down!" }
          ]
        },
        {
          type: 'tap-error',
          title: 'Зірви плакат глючка',
          voice: 'На кожному плакаті одне зайве слово. Торкнись його — і плакат порветься!',
          hero: 'tim',
          items: [
            { text: 'I *am* play football.', fixed: 'I play football.', explain: '«Play» — це дія. Шукай зайве am, is чи are.' },
            { text: 'She *is* likes pizza.', fixed: 'She likes pizza.', explain: '«Likes» — це дія. Яке слово тут зайве?' },
            { text: 'He *is* lives in Kyiv.', fixed: 'He lives in Kyiv.', explain: '«Lives» — дія. Зайвун заховав тут is.' },
            { text: 'We *are* go to school every day.', fixed: 'We go to school every day.', explain: '«Go» — це дія. Шукай зайве are.' },
            { text: 'My cat *is* sleeps on the sofa.', fixed: 'My cat sleeps on the sofa.', explain: '«Sleeps» — дія. Яке слово зайве?' },
            { text: 'They *are* eat apples.', fixed: 'They eat apples.', explain: '«Eat» — це дія. Зайве слово поруч із нею.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Бі розкладає слова на дві коробки.',
          bg: 'garden',
          actors: [{ hero: 'bee' }, { emoji: '📦' }],
          bubbles: [{ by: 0, en: "Some words need me. Some words don't!" }]
        },
        {
          type: 'sort',
          title: 'Дві коробки',
          voice: 'Цьому слову потрібна Бі чи ні? Перетягни картку в коробку.',
          hero: 'bee',
          bins: [
            { id: 'bee', icon: '🐝', label: 'З БІ', color: 'amber', wrong: 'Це не дія! Без Бі не вийде: I am hungry.' },
            { id: 'action', icon: '⚽', label: 'БЕЗ БІ', color: 'sky', wrong: 'Це дія! Бі тут не потрібна: I play.' }
          ],
          items: [
            { emoji: '😋', en: 'hungry', bin: 'bee', after: 'I am hungry.' },
            { emoji: '⚽', en: 'play', bin: 'action', after: 'I play football.' },
            { emoji: '🎂', en: 'ten years old', bin: 'bee', after: 'I am ten years old.' },
            { emoji: '❤️', en: 'like', bin: 'action', after: 'I like cats.' },
            { emoji: '🏠', en: 'at home', bin: 'bee', after: 'I am at home.' },
            { emoji: '🏡', en: 'live', bin: 'action', after: 'I live in Lviv.' },
            { emoji: '😊', en: 'happy', bin: 'bee', after: 'I am happy.' },
            { emoji: '🍎', en: 'eat', bin: 'action', after: 'I eat apples.' }
          ]
        },
        {
          type: 'panel',
          caption: 'На крилах Бі — три слова. Яке обрати?',
          bg: 'garden',
          actors: [{ hero: 'bee', dots: true }],
          bubbles: [{ by: 0, en: 'I am. She is. They are!' }]
        },
        {
          type: 'quiz',
          title: 'Яке крило: am, is чи are?',
          voice: 'Бі потрібна. Обери правильне крило!',
          hero: 'bee',
          items: [
            { emoji: '🏠', prompt: 'They ___ at home.', options: ['are', 'is', 'am'], explain: 'They → are.' },
            { emoji: '🎂', prompt: 'I ___ nine years old.', options: ['am', 'is', 'are'], explain: 'I → am.' },
            { emoji: '🐶', prompt: 'My dog ___ funny.', options: ['is', 'are', 'am'], explain: 'My dog = it → is.' },
            { emoji: '🤝', prompt: 'We ___ friends.', options: ['are', 'am', 'is'], explain: 'We → are.' },
            { emoji: '⚡', prompt: 'Spark ___ fast.', options: ['is', 'are', 'am'], explain: 'Spark = she → is.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Головний Зайвун не здається!',
          bg: 'villain',
          effect: 'glitch',
          actors: [{ hero: 'bee' }, { hero: 'glitch', name: 'Зайвун' }],
          bubbles: [
            { by: 1, en: 'I am like pizza! Ha-ha!', shout: true },
            { by: 0, en: 'No! I like pizza!' }
          ]
        },
        {
          type: 'quiz',
          title: 'Прожени Зайвуна!',
          voice: 'Кожна правильна відповідь — удар по Зайвуну!',
          hero: 'bee',
          boss: 'glitch',
          bossName: 'Зайвун',
          items: [
            { emoji: '🍕', prompt: 'I ___ pizza.', options: ['like', 'am like', 'is like'], explain: '«Like» — це дія. Без Бі!' },
            { emoji: '😴', prompt: 'Tim ___ tired.', options: ['is', 'am', 'are'], explain: 'Tired — не дія. Tim = he → is.' },
            { emoji: '🍯', prompt: 'Bee ___ honey.', options: ['makes', 'is makes', 'is make'], explain: '«Makes» — дія. Бі тут не потрібна!' },
            { emoji: '🏫', prompt: 'We ___ at school.', options: ['are', 'is', 'am'], explain: 'At school — не дія. We → are.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Зайвуни тікають. Бі може нарешті відпочити.',
          bg: 'garden',
          effect: 'thaw',
          actors: [{ hero: 'tim' }, { hero: 'bee' }],
          bubbles: [
            { by: 0, en: 'Tell us about you!' },
            { by: 1, en: 'I can help!' }
          ]
        },
        {
          type: 'about',
          title: 'Скажи про себе',
          voice: 'Обери картинку про себе. А потім виріши: потрібна тут Бі чи ні?',
          hero: 'bee',
          beeWord: 'am',
          rows: [
            {
              ask: 'Скільки тобі років?',
              prompt: 'I ___ {} years old.',
              choices: [
                { emoji: '7️⃣', en: 'seven' },
                { emoji: '8️⃣', en: 'eight' },
                { emoji: '9️⃣', en: 'nine' },
                { emoji: '🔟', en: 'ten' },
                { emoji: '🎂', en: 'eleven' },
                { emoji: '🎉', en: 'twelve' }
              ],
              bee: true,
              explain: 'Years old — це не дія. Без Бі речення падає!'
            },
            {
              ask: 'Що ти любиш?',
              prompt: 'I ___ like {}.',
              choices: [
                { emoji: '🐈', en: 'cats' },
                { emoji: '🐕', en: 'dogs' },
                { emoji: '🍕', en: 'pizza' },
                { emoji: '⚽', en: 'football' },
                { emoji: '🎨', en: 'drawing' },
                { emoji: '🍦', en: 'ice cream' }
              ],
              bee: false,
              explain: '«Like» — це дія. Бі тут зайва!'
            },
            {
              ask: 'Де ти живеш?',
              prompt: 'I ___ live in {}.',
              choices: [
                { emoji: '🏰', en: 'Kyiv' },
                { emoji: '🦁', en: 'Lviv' },
                { emoji: '⚓', en: 'Odesa' },
                { emoji: '🏭', en: 'Kharkiv' },
                { emoji: '🌉', en: 'Dnipro' },
                { emoji: '🏡', en: 'a village' }
              ],
              bee: false,
              explain: '«Live» — це дія. Бі не потрібна.'
            },
            {
              ask: 'Який ти сьогодні?',
              prompt: 'I ___ {} today.',
              choices: [
                { emoji: '😊', en: 'happy' },
                { emoji: '😴', en: 'tired' },
                { emoji: '😋', en: 'hungry' },
                { emoji: '😎', en: 'cool' },
                { emoji: '🤩', en: 'excited' },
                { emoji: '🙂', en: 'fine' }
              ],
              bee: true,
              explain: 'Це не дія, а стан. Клич Бі!'
            }
          ]
        },
        {
          type: 'reward',
          card: 'bee',
          title: 'Картка героя: Бі',
          text: 'Немає дії — клич Бі: am, is, are. Є дія — Бі відпочиває.'
        }
      ]
    },
    {
      id: 'spark-lightning',
      label: 'Епізод 3',
      title: 'S-блискавка Спарк',
      subtitle: 'Закінчення -s, -es, -ies',
      icon: '⚡',
      skillId: 's-ending',
      steps: [
        {
          type: 'panel',
          caption: 'Вокзал Дейлівіля. Потяг завмер на місці.',
          bg: 'station',
          actors: [{ emoji: '🚂', name: 'The train go.' }, { hero: 'spark' }],
          bubbles: [{ by: 1, en: '"The train go"? Something is wrong!' }]
        },
        {
          type: 'panel',
          caption: 'S-крадії вкрали в місті всі -s!',
          bg: 'villain',
          effect: 'glitch',
          actors: [{ hero: 'glitch', name: 'S-крадій' }, { emoji: '💰', small: true }],
          bubbles: [{ by: 0, en: 'All the S are mine! Ha-ha!', shout: true }]
        },
        {
          type: 'panel',
          caption: 'Спарк заряджає блискавку…',
          bg: 'station',
          effect: 'flash',
          actors: [{ hero: 'spark' }, { emoji: '🚂', name: 'The train goes.', dots: true }],
          bubbles: [
            { by: 0, en: 'The train = it. It needs S!' },
            { by: 0, en: 'Zap! The train goes!', shout: true }
          ]
        },
        {
          type: 'panel',
          caption: 'Але S-крадій ставить пастку.',
          bg: 'street',
          effect: 'glitch',
          actors: [{ hero: 'glitch', name: 'S-крадій' }, { hero: 'spark' }],
          bubbles: [
            { by: 0, en: 'I likes cake! Ha-ha!', shout: true },
            { by: 1, en: 'I? No S for me!' }
          ]
        },
        {
          type: 'power',
          hero: 'spark',
          title: 'Суперсила Спарк: S після he, she, it',
          lines: [
            { icon: '⚡', text: 'he, she, it → дієслово + S: she plays' },
            { icon: '✋', text: 'I, you, we, they → без S: they play' },
            { icon: '🧑‍🤝‍🧑', text: 'Tim = he · Spark = she · the train = it · Tim and Bee = they' }
          ],
          examples: [
            { en: 'She plays tennis.', ua: 'she → plays' },
            { en: 'They play tennis.', ua: 'they → без S' }
          ]
        },
        {
          type: 'sort',
          title: 'Хто це: he, she, it чи they?',
          voice: 'Перетягни картку в хмаринку: he, she, it чи they.',
          hero: 'spark',
          bins: [
            { id: 'he', icon: '👦', label: 'HE', color: 'sky', wrong: 'Хлопчик або чоловік — це he.' },
            { id: 'she', icon: '👧', label: 'SHE', color: 'rose', wrong: 'Дівчинка або жінка — це she.' },
            { id: 'it', icon: '📦', label: 'IT', color: 'amber', wrong: 'Предмет, тварина чи робот — це it.' },
            { id: 'they', icon: '👥', label: 'THEY', color: 'emerald', wrong: 'Двоє і більше — це they.' }
          ],
          items: [
            { emoji: '🧒', en: 'Tim', bin: 'he', after: 'Tim = he.' },
            { emoji: '👧', en: 'Spark', bin: 'she', after: 'Spark = she.' },
            { emoji: '🤖', en: 'Do-Bot', bin: 'it', after: 'Do-Bot = it.' },
            { emoji: '🧒🐝', en: 'Tim and Bee', bin: 'they', after: 'Tim and Bee = they.' },
            { emoji: '🚂', en: 'the train', bin: 'it', after: 'The train = it.' },
            { emoji: '👩', en: 'my mum', bin: 'she', after: 'My mum = she.' },
            { emoji: '🐈🐈', en: 'the cats', bin: 'they', after: 'The cats = they.' },
            { emoji: '👨', en: 'Dad', bin: 'he', after: 'Dad = he.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Тепер — тир! Блискавка влучає тільки туди, де потрібна S.',
          bg: 'sky',
          effect: 'flash',
          actors: [{ hero: 'spark' }],
          bubbles: [{ by: 0, en: 'He, she, it — S fits!', shout: true }]
        },
        {
          type: 'zap',
          title: 'Влуч блискавкою',
          voice: 'Торкнись лише тих дієслів, яким потрібна S. Після I, you, we, they блискавка відскакує!',
          hero: 'spark',
          rounds: [
            [
              { subject: 'She', verb: 'play', rest: 'tennis.', who: 'she', form: 'plays' },
              { subject: 'They', verb: 'play', rest: 'tennis.', who: 'they' },
              { subject: 'Tim', verb: 'like', rest: 'apples.', who: 'he', form: 'likes' },
              { subject: 'I', verb: 'like', rest: 'cake.', who: 'i' },
              { subject: 'The clock', verb: 'tick', rest: 'again.', who: 'it', form: 'ticks' }
            ],
            [
              { subject: 'We', verb: 'read', rest: 'books.', who: 'we' },
              { subject: 'Do-Bot', verb: 'help', rest: 'people.', who: 'it', form: 'helps' },
              { subject: 'My mum', verb: 'drink', rest: 'tea.', who: 'she', form: 'drinks' },
              { subject: 'You', verb: 'run', rest: 'fast.', who: 'you' },
              { subject: 'The cats', verb: 'sleep', rest: 'a lot.', who: 'they' }
            ]
          ]
        },
        {
          type: 'panel',
          caption: 'Блискавка перегрілася! Час до Кузні закінчень.',
          bg: 'forge',
          actors: [{ hero: 'spark' }, { emoji: '🔥' }],
          bubbles: [{ by: 0, en: 'Watch — watches? Fly — flies?' }]
        },
        {
          type: 'power',
          hero: 'spark',
          title: 'Кузня закінчень',
          lines: [
            { icon: '🔥', text: 's, sh, ch, x, o → -es: watches, fixes, goes' },
            { icon: '🦋', text: 'приголосна + y → -ies: fly → flies (але play → plays)' },
            { icon: '⭐', text: 'особливе слово: have → has' },
            { icon: '⚡', text: 'усі інші → просто -s: plays, likes' }
          ],
          examples: [
            { en: 'Spark flies.', ua: 'fly → flies' },
            { en: 'Tim watches TV.', ua: 'watch → watches' }
          ]
        },
        {
          type: 'sort',
          title: 'Кузня закінчень',
          voice: 'Кинь слово-заготовку в правильну піч.',
          hero: 'spark',
          bins: [
            { id: 's', icon: '⚡', label: '-S', color: 'sky', wrong: 'Звичайне слово — просто + s. І play → plays: перед y голосна!' },
            { id: 'es', icon: '🔥', label: '-ES', color: 'amber', wrong: 'Закінчується на s, sh, ch, x чи o → -es.' },
            { id: 'ies', icon: '🦋', label: '-IES', color: 'rose', wrong: 'Приголосна + y → y зникає, додаємо -ies.' },
            { id: 'special', icon: '⭐', label: 'ОСОБЛИВЕ', color: 'emerald', wrong: 'Це особливе слово: have → has.' }
          ],
          items: [
            { emoji: '🎮', en: 'play', bin: 's', after: 'plays' },
            { emoji: '📺', en: 'watch', bin: 'es', after: 'watches' },
            { emoji: '🦋', en: 'fly', bin: 'ies', after: 'flies' },
            { emoji: '🎒', en: 'have', bin: 'special', after: 'has' },
            { emoji: '❤️', en: 'like', bin: 's', after: 'likes' },
            { emoji: '🔧', en: 'fix', bin: 'es', after: 'fixes' },
            { emoji: '😢', en: 'cry', bin: 'ies', after: 'cries' },
            { emoji: '🚶', en: 'go', bin: 'es', after: 'goes' },
            { emoji: '🛠️', en: 'do', bin: 'es', after: 'does' },
            { emoji: '📚', en: 'study', bin: 'ies', after: 'studies' },
            { emoji: '🧼', en: 'wash', bin: 'es', after: 'washes' }
          ]
        },
        {
          type: 'panel',
          caption: 'Тепер Спарк кує слова сама. А ти зможеш?',
          bg: 'forge',
          actors: [{ hero: 'spark' }, { emoji: '⚒️' }],
          bubbles: [{ by: 0, en: 'Write it! Write it right!' }]
        },
        {
          type: 'input',
          title: 'Викуй сам',
          voice: 'Впиши правильну форму слова. Пам’ятай про -es та -ies!',
          hero: 'spark',
          items: [
            { emoji: '🦸‍♀️', prompt: 'Spark ___ over the city.', base: 'fly', answer: 'flies', explain: 'Приголосна + y → -ies: flies.' },
            { emoji: '📺', prompt: 'Tim ___ TV every evening.', base: 'watch', answer: 'watches', explain: 'Після ch → -es: watches.' },
            { emoji: '🎮', prompt: 'My brother ___ games.', base: 'play', answer: 'plays', explain: 'Перед y голосна → просто -s: plays.' },
            { emoji: '🚂', prompt: 'The train ___ to Kyiv.', base: 'go', answer: 'goes', explain: 'Після o → -es: goes.' },
            { emoji: '🐝', prompt: 'Bee ___ a little garden.', base: 'have', answer: 'has', explain: 'Особливе слово: have → has.' },
            { emoji: '🤖', prompt: 'Do-Bot ___ the dishes every day.', base: 'wash', answer: 'washes', explain: 'Після sh → -es: washes.' }
          ]
        },
        {
          type: 'panel',
          caption: 'S-крадій ховається в темряві. Його можна тільки почути!',
          bg: 'villain',
          actors: [{ hero: 'glitch', name: 'S-крадій' }],
          bubbles: [{ by: 0, en: 'Listen… Which one is right?' }]
        },
        {
          type: 'audio',
          title: 'Аудіодетектив',
          voice: 'Послухай обидва варіанти й обери той, що звучить правильно.',
          hero: 'spark',
          items: [
            { emoji: '📺', right: 'She watches TV.', wrong: 'She watch TV.', explain: 'She → watches.' },
            { emoji: '⚽', right: 'He plays football.', wrong: 'He play football.', explain: 'He → plays.' },
            { emoji: '🐦', right: 'Birds fly.', wrong: 'Birds flies.', explain: 'Birds = they → без S.' },
            { emoji: '🍎', right: 'My mum likes apples.', wrong: 'My mum like apples.', explain: 'My mum = she → likes.' },
            { emoji: '🏫', right: 'We go to school.', wrong: 'We goes to school.', explain: 'We → без S.' }
          ]
        },
        {
          type: 'panel',
          caption: 'S-крадій тікає з мішком літер S!',
          bg: 'villain',
          effect: 'glitch',
          actors: [{ hero: 'spark' }, { hero: 'glitch', name: 'S-крадій' }],
          bubbles: [
            { by: 0, en: 'Give back the S!', shout: true },
            { by: 1, en: 'Catch me if you can!' }
          ]
        },
        {
          type: 'quiz',
          title: 'Злови S-крадія!',
          voice: 'Кожна правильна відповідь — блискавка в S-крадія!',
          hero: 'spark',
          boss: 'glitch',
          bossName: 'S-крадій',
          items: [
            { emoji: '🕰️', prompt: 'The clock ___ again.', options: ['ticks', 'tick', 'tickes'], explain: 'The clock = it → ticks.' },
            { emoji: '🧒🐝', prompt: 'Tim and Bee ___ to school.', options: ['go', 'goes', 'gos'], explain: 'Tim and Bee = they → без S.' },
            { emoji: '🌸', prompt: 'Bee ___ over the flowers.', options: ['flies', 'flys', 'fly'], explain: 'Bee = she, приголосна + y → flies.' },
            { emoji: '⏱️', prompt: 'Mr. Now ___ a big stopwatch.', options: ['has', 'haves', 'have'], explain: 'Mr. Now = he, have → has.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Усі -s повернулися! Потяг їде, годинник цокає.',
          bg: 'station',
          effect: 'thaw',
          actors: [{ emoji: '🚂', dots: true }, { hero: 'spark' }, { emoji: '🕰️', dots: true }],
          bubbles: [{ by: 1, en: 'The train goes. The clock ticks!' }]
        },
        {
          type: 'reward',
          card: 'spark',
          title: 'Картка героя: Спарк',
          text: 'He, she, it — S fits! Місто отримало назад усі -s: -s, -es, -ies і особливе has.'
        }
      ]
    }
  ],
  upcoming: [
    { label: 'Епізод 4', title: 'Щит Ду-Бота', icon: '🛡️' },
    { label: 'Епізод 5', title: 'Допит шпигуна', icon: '🕵️' },
    { label: 'Фінал', title: 'Битва за Серце Звичок', icon: '❤️‍🔥' }
  ]
}
