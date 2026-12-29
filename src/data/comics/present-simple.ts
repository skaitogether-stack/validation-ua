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
    // Епізод для 12–15 років, сценарій: docs/comics/present-simple-episode-1-v2.md
    {
      id: 'text-me-later',
      label: 'Епізод 1',
      title: 'Text me later',
      subtitle: 'Взагалі чи в цю мить?',
      icon: '💬',
      skillId: 'meaning',
      heroes: ['max', 'sonya', 'leo'],
      steps: [
        {
          type: 'panel',
          caption: 'Макс знайомиться з Лео з Ірландії.',
          bg: 'room',
          actors: [{ hero: 'max' }, { prop: 'guitar-case', name: 'гітара в чохлі' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [{ by: 2, en: 'Hi, Max! Tell me about you!', uk: 'Привіт, Максе! Розкажи про себе!' }]
        },
        {
          // без перекладу навмисно: різницю розкриває контраст далі
          type: 'panel',
          caption: 'Макс думає українською, а пише англійською.',
          bg: 'room',
          actors: [{ hero: 'max' }, { prop: 'guitar-case', name: 'гітара в чохлі' }],
          bubbles: [
            { by: 0, uk: 'Я граю на гітарі.', think: true },
            { by: 0, en: "I'm playing the guitar." }
          ]
        },
        {
          type: 'panel',
          caption: 'Лео виходить із чату.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'leo', name: 'Лео · не в мережі', away: true }],
          bubbles: [
            { by: 1, en: 'Oh, now? OK! Text me later.', uk: 'О, зараз? Гаразд! Напиши мені пізніше.' },
            { by: 0, uk: 'Чому він пішов?', think: true }
          ]
        },
        {
          type: 'panel',
          caption: 'Соня читає чат. Ось що уявив Лео:',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, uk: 'Він подумав, що ти граєш просто в цю мить.', picture: '🧑‍🦱🎸🎶' },
            { by: 0, uk: 'Але ж я мав на увазі, що взагалі граю!' }
          ]
        },
        {
          type: 'contrast',
          title: 'Одне «я граю» — два речення',
          intro: 'Українською «я граю» підходить для обох ситуацій. Англійською треба вибрати.',
          sides: [
            {
              label: 'Взагалі',
              icon: '🧑‍🦱💬',
              scene: 'Гітара в чохлі. Макс розповідає про себе.',
              en: 'I play the guitar.',
              mark: 'play',
              uk: 'Це моє захоплення.'
            },
            {
              label: 'У цю мить',
              icon: '🧑‍🦱🎸🎶',
              scene: 'Гітара в руках. Макс грає.',
              en: "I'm playing the guitar.",
              mark: "'m playing",
              uk: 'Я роблю це саме тепер.'
            }
          ],
          outro: 'Час, який каже «так буває взагалі», називається Present Simple.'
        },
        {
          type: 'panel',
          caption: 'Соня теж хоче написати Лео. Ось як вона думає.',
          bg: 'room',
          actors: [{ hero: 'sonya' }, { emoji: '🛹', name: 'біля дверей', small: true }],
          bubbles: [
            { by: 0, uk: '«Ми з друзями катаємося на скейті». Ми катаємося в цю мить? Ні, я сиджу тут.', think: true },
            { by: 0, uk: 'Це наше захоплення, тобто взагалі.', think: true },
            { by: 0, en: 'We skate.', uk: 'Ми катаємося на скейті.' }
          ]
        },
        {
          type: 'situation',
          title: 'Допоможи Максові',
          voice: 'Перший крок уже зроблено. Обери речення для Лео.',
          hero: 'max',
          items: [
            {
              emoji: '📓',
              situation: 'Макс хоче написати: «Я малюю комікси». Альбом закритий. У цю мить він не малює, а розповідає про себе. Отже…',
              options: ['I draw comics.', "I'm drawing comics."],
              good: 'Так. Це захоплення Макса, тобто взагалі.',
              explain: 'Лео подумає, що олівець у Макса в руці. Але Макс розповідає про захоплення. Запитай себе: це взагалі чи в цю мить?',
              words: [{ en: 'draw', uk: 'малювати' }]
            }
          ]
        },
        {
          type: 'panel',
          caption: 'Лео знову в мережі.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'sonya' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 0, en: 'I play the guitar. I draw comics.', uk: 'Я граю на гітарі. Я малюю комікси.' },
            { by: 2, en: 'Cool! I play the drums!', uk: 'Круто! Я граю на барабанах!', picture: '🥁' },
            { by: 1, uk: 'О, тепер у вас майже гурт.' }
          ]
        },
        {
          type: 'situation',
          title: 'Що ти скажеш?',
          voice: 'Уяви ситуацію й обери речення, яке зрозуміють правильно.',
          hero: 'sonya',
          items: [
            {
              emoji: '🏊',
              situation: 'Новий знайомий питає про твої захоплення. Ти ходиш у басейн.',
              options: ['I swim.', "I'm swimming."],
              good: 'Так. Ти розповідаєш про захоплення, тобто взагалі.',
              explain: 'Так він подумає, що ти у воді. А ти розповідаєш про захоплення, тобто взагалі. Запитай себе: я роблю це просто тепер?',
              words: [{ en: 'swim', uk: 'плавати' }]
            },
            {
              emoji: '⌚',
              situation: 'Мама дзвонить на твій водонепроникний годинник. Вона чує плескіт.',
              options: ["I'm swimming.", 'I swim.'],
              good: 'Так. Мама розуміє, що ти у воді в цю мить.',
              explain: 'Так мама почує лише, що ти взагалі плаваєш. А треба пояснити плескіт. Запитай себе: що відбувається в цю мить?',
              words: [{ en: 'swim', uk: 'плавати' }]
            },
            {
              emoji: '🐟',
              situation: 'Друг готує вечерю на всіх і питає, чи підійде тобі риба.',
              options: ['I eat fish.', "I'm eating fish."],
              good: 'Так. Друг питає, що ти їси взагалі.',
              explain: 'Так виходить, що риба вже в тебе на виделці. А друг питає, що ти їси взагалі. Запитай себе: це про мене загалом чи про цю мить?',
              words: [
                { en: 'eat', uk: 'їсти' },
                { en: 'fish', uk: 'риба' }
              ]
            },
            {
              emoji: '📞',
              situation: 'Тобі дзвонять, а в тебе повний рот. На тарілці риба.',
              options: ["I'm eating fish.", 'I eat fish.'],
              good: 'Так. Це пояснює, чому ти говориш нерозбірливо в цю мить.',
              explain: 'Так ти кажеш, що риба взагалі є у твоєму меню. А треба пояснити, чому ти говориш нерозбірливо. Запитай себе: що я роблю в цю мить?',
              words: [
                { en: 'eat', uk: 'їсти' },
                { en: 'fish', uk: 'риба' }
              ]
            }
          ]
        },
        {
          type: 'situation',
          title: 'Що має на увазі Лео?',
          voice: 'Прочитай повідомлення Лео й обери, що він хотів сказати.',
          hero: 'leo',
          items: [
            {
              emoji: '💬',
              quote: 'My sisters sing.',
              options: ['Вони співають у шкільному хорі.', 'Вони співають за стіною й заважають Лео спати.'],
              good: 'Так. Sing каже, що так буває взагалі.',
              explain: 'Про спів за стіною Лео написав би «My sisters are singing». Sing каже, що так буває взагалі. Подивись на форму дієслова: що вона повідомляє?',
              words: [
                { en: 'sisters', uk: 'сестри' },
                { en: 'sing', uk: 'співати' }
              ]
            },
            {
              emoji: '💬',
              quote: 'My neighbours are dancing.',
              options: ['У Лео над головою трясеться стеля.', 'Сусіди ходять до танцювальної студії.'],
              good: 'Так. Are dancing каже, що вони танцюють у цю мить.',
              explain: 'Про студію Лео написав би «My neighbours dance». Are dancing каже, що вони танцюють у цю мить. Подивись на форму дієслова: що вона повідомляє?',
              words: [
                { en: 'neighbours', uk: 'сусіди' },
                { en: 'dance', uk: 'танцювати' }
              ]
            }
          ]
        },
        {
          type: 'write',
          title: 'Напиши Лео про себе',
          voice: 'Обери дві теми. До кожної напиши одне речення, що починається з I або We.',
          hero: 'max',
          topics: [
            {
              id: 'music',
              icon: '🎧',
              label: 'Музика',
              words: [
                { en: 'play the guitar', uk: 'грати на гітарі' },
                { en: 'sing', uk: 'співати' },
                { en: 'dance', uk: 'танцювати' }
              ]
            },
            {
              id: 'sport',
              icon: '🏀',
              label: 'Спорт',
              words: [
                { en: 'play basketball', uk: 'грати в баскетбол' },
                { en: 'swim', uk: 'плавати' },
                { en: 'skate', uk: 'кататися на скейті' }
              ]
            },
            {
              id: 'games',
              icon: '🎮',
              label: 'Ігри',
              words: [
                { en: 'play chess', uk: 'грати в шахи' },
                { en: 'play video games', uk: 'грати у відеоігри' }
              ]
            },
            {
              id: 'food',
              icon: '🍝',
              label: 'Їжа',
              words: [
                { en: 'cook', uk: 'готувати' },
                { en: 'eat', uk: 'їсти' }
              ]
            },
            {
              id: 'friends',
              icon: '👥',
              label: 'Друзі',
              words: [
                { en: 'watch films', uk: 'дивитися фільми' },
                { en: 'play', uk: 'грати' }
              ]
            },
            {
              id: 'own',
              icon: '✏️',
              label: 'Своя тема',
              words: [
                { en: 'read', uk: 'читати' },
                { en: 'draw', uk: 'малювати' },
                { en: 'watch', uk: 'дивитися' }
              ]
            }
          ],
          sample: {
            en: 'I cook pasta.',
            reason: 'Я пишу саме так, бо розповідаю, що роблю взагалі, а не в цю мить.'
          }
        },
        {
          type: 'reward',
          heading: 'Готово!',
          icon: '💬',
          title: 'Запитай себе: це взагалі чи в цю мить?',
          text: "Взагалі → I play. У цю мить → I'm playing."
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
