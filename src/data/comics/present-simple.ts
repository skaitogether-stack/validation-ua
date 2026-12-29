import type { Comic } from './types'

// «Чат із Лео» — комікс про Present Simple для 12–15 років.
// Сценарії: docs/comics/present-simple-episode-1-v2.md (епізод 1) і
// docs/comics/present-simple-chat-with-leo.md (пролог, епізоди 2–4)

export const presentSimpleComic: Comic = {
  tenseId: 'present-simple',
  title: 'Чат із Лео',
  tagline: 'Макс листується з Лео з Ірландії. Одна форма дієслова — і Лео розуміє щось зовсім інше.',
  episodes: [
    {
      id: 'prologue',
      label: 'Пролог',
      title: 'Новий контакт',
      subtitle: 'Хто є хто',
      icon: '📱',
      steps: [
        {
          type: 'panel',
          caption: 'Школа Макса й Соні починає спільний проєкт зі школою в Ірландії.',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, uk: 'Кожному дають співрозмовника. Писати треба англійською.' },
            { by: 0, uk: 'Слова я знаю. А от речення виходять дивні.' }
          ]
        },
        {
          type: 'meet',
          title: 'Хто є хто',
          voice: 'Познайомся з героями.',
          heroes: ['max', 'sonya', 'leo']
        },
        {
          type: 'panel',
          caption: 'Як читати цей комікс',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, uk: 'Переклад стоїть під англійською реплікою. Кнопка 🔊 її озвучує.' },
            { by: 0, uk: 'А якщо я помилюся у вправі?' },
            { by: 1, uk: 'Побачиш, як тебе зрозуміють. Потім спробуєш ще раз.' }
          ]
        },
        {
          type: 'reward',
          heading: 'Починаємо!',
          icon: '💬',
          title: 'Лео вже в мережі',
          text: 'Далі — перша розмова Макса й Лео.'
        }
      ]
    },
    {
      id: 'text-me-later',
      label: 'Епізод 1',
      title: 'Text me later',
      subtitle: 'Взагалі чи в цю мить?',
      icon: '💬',
      skillId: 'meaning',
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
          outro: ['Час, який каже «так буває взагалі», називається Present Simple.']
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
          pick: 2,
          topics: [
            {
              id: 'music',
              icon: '🎧',
              label: 'Музика',
              start: 'I … або We …',
              check: 'general',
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
              start: 'I … або We …',
              check: 'general',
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
              start: 'I … або We …',
              check: 'general',
              words: [
                { en: 'play chess', uk: 'грати в шахи' },
                { en: 'play video games', uk: 'грати у відеоігри' }
              ]
            },
            {
              id: 'food',
              icon: '🍝',
              label: 'Їжа',
              start: 'I … або We …',
              check: 'general',
              words: [
                { en: 'cook', uk: 'готувати' },
                { en: 'eat', uk: 'їсти' }
              ]
            },
            {
              id: 'friends',
              icon: '👥',
              label: 'Друзі',
              start: 'I … або We …',
              check: 'general',
              words: [
                { en: 'watch films', uk: 'дивитися фільми' },
                { en: 'play', uk: 'грати' }
              ]
            },
            {
              id: 'own',
              icon: '✏️',
              label: 'Своя тема',
              start: 'I … або We …',
              check: 'general',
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
      id: 'like-pizza',
      label: 'Епізод 2',
      title: 'I am like pizza',
      subtitle: 'Коли потрібне am / is / are?',
      icon: '🍕',
      skillId: 'be-do',
      steps: [
        {
          type: 'panel',
          caption: 'Макс і Лео говорять про їжу.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [{ by: 1, en: 'I like pizza. And you?', uk: 'Я люблю піцу. А ти?' }]
        },
        {
          // без перекладу навмисно: що вийшло насправді, пояснює наступний кадр
          type: 'panel',
          caption: 'Макс відповідає.',
          bg: 'room',
          actors: [{ hero: 'max' }, { emoji: '🍕', small: true }],
          bubbles: [
            { by: 0, uk: 'Я люблю піцу.', think: true },
            { by: 0, en: 'I am like pizza.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Лео здивований.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 1, en: 'You are like pizza? Round and hot?', uk: 'Ти схожий на піцу? Круглий і гарячий?', picture: '🧑‍🦱 = 🍕' },
            { by: 0, uk: 'Що я такого написав?', think: true }
          ]
        },
        {
          type: 'panel',
          caption: 'Соня читає чат.',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, uk: 'I am like pizza — це «я схожий на піцу». Зайве слово am змінило зміст.' },
            { by: 0, uk: 'То am взагалі не потрібне?' },
            { by: 1, uk: 'Потрібне, але не тут. У твоєму реченні вже було дієслово.' }
          ]
        },
        {
          type: 'contrast',
          title: 'Чи є вже дієслово?',
          intro: 'В англійському реченні завжди має бути дієслово. Українською можна сказати «Я голодний», і дієслова там не видно.',
          sides: [
            {
              label: 'Дієслово вже є',
              icon: '🍕❤️',
              scene: '«Я люблю піцу». Люблю — це дієслово like.',
              en: 'I like pizza.',
              mark: 'like',
              uk: 'Нічого не додаємо.'
            },
            {
              label: 'Дієслова немає',
              icon: '😋',
              scene: '«Я голодний». Голодний — це який я, а не дієслово.',
              en: 'I am hungry.',
              mark: 'am',
              uk: 'Додаємо am, is або are.'
            }
          ],
          outro: [
            'Яке саме: I → am. He, she, it → is. You, we, they → are.',
            "А як же I'm playing? Там am працює в парі з -ing. Без -ing воно біля play зайве."
          ]
        },
        {
          type: 'panel',
          caption: 'Соня пише про друзів. Ось як вона думає.',
          bg: 'room',
          actors: [{ hero: 'sonya' }, { emoji: '🛹', small: true }],
          bubbles: [
            { by: 0, uk: '«Мої друзі втомлені». Чи є тут дієслово? Ні. Втомлені — це які вони.', think: true },
            { by: 0, uk: 'Отже, додаю are.', think: true },
            { by: 0, en: 'My friends are tired.', uk: 'Мої друзі втомлені.' }
          ]
        },
        {
          type: 'situation',
          title: 'Допоможи Максові',
          voice: 'Перший крок уже зроблено. Обери речення для Лео.',
          hero: 'max',
          items: [
            {
              emoji: '🏙️',
              situation: 'Макс хоче написати: «Я живу в Києві». Живу — це дієслово live. Отже…',
              options: ['I live in Kyiv.', 'I am live in Kyiv.'],
              good: 'Так. Дієслово live вже є, тож am не потрібне.',
              explain: 'Тут уже є дієслово live, тому am зайве. Запитай себе: чи є в реченні вже дієслово?',
              words: [{ en: 'live', uk: 'жити' }]
            }
          ]
        },
        {
          type: 'panel',
          caption: 'Макс виправляється.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'sonya' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 0, en: 'I like pizza. I am hungry!', uk: 'Я люблю піцу. Я голодний!' },
            { by: 2, en: 'Me too!', uk: 'Я теж!' },
            { by: 1, uk: 'Вітаю, ти більше не піца.' }
          ]
        },
        {
          type: 'situation',
          title: 'Як це написати?',
          voice: 'Знайди, чи є в реченні дієслово, і обери правильний варіант.',
          hero: 'sonya',
          items: [
            {
              emoji: '😴',
              situation: '«Я втомлений».',
              options: ['I am tired.', 'I tired.'],
              good: 'Так. Tired — це який я, тож потрібне am.',
              explain: 'Tired каже, який ти, і це не дієслово. Тому додаємо am. Запитай себе: чи є тут дієслово?',
              words: [{ en: 'tired', uk: 'втомлений, втомлена' }]
            },
            {
              emoji: '🎸',
              situation: '«Ми граємо в гурті».',
              options: ['We play in a band.', 'We are play in a band.'],
              good: 'Так. Play — це дієслово, нічого не додаємо.',
              explain: 'Граємо — це дієслово play. Воно вже є, тож are зайве. Запитай себе: чи є тут дієслово?',
              words: [{ en: 'band', uk: 'гурт' }]
            },
            {
              emoji: '😄',
              situation: '«Лео веселий».',
              options: ['Leo is funny.', 'Leo funny.'],
              good: 'Так. Funny — це який Лео, тож потрібне is.',
              explain: 'Funny каже, який Лео, і це не дієслово. Тому додаємо is. Запитай себе: чи є тут дієслово?',
              words: [{ en: 'funny', uk: 'веселий, смішний' }]
            },
            {
              emoji: '🐈',
              situation: '«Я люблю котів».',
              options: ['I like cats.', 'I am like cats.'],
              good: 'Так. Like — це дієслово «любити».',
              explain: 'I am like cats означає «я схожий на котів». Люблю — це вже дієслово like. Запитай себе: чи є тут дієслово?',
              words: [{ en: 'like', uk: 'любити' }]
            },
            {
              emoji: '🏠',
              situation: '«Мої друзі вдома».',
              options: ['My friends are at home.', 'My friends at home.'],
              good: 'Так. Вдома — це де вони, тож потрібне are.',
              explain: 'At home каже, де твої друзі, і це не дієслово. Тому додаємо are. Запитай себе: чи є тут дієслово?',
              words: [{ en: 'at home', uk: 'вдома' }]
            },
            {
              emoji: '🚶',
              situation: '«Ми живемо поруч».',
              options: ['We live nearby.', 'We are live nearby.'],
              good: 'Так. Live — це дієслово, нічого не додаємо.',
              explain: 'Живемо — це дієслово live. Воно вже є, тож are зайве. Запитай себе: чи є тут дієслово?',
              words: [
                { en: 'live', uk: 'жити' },
                { en: 'nearby', uk: 'поруч' }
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
              quote: 'My sisters are like cats.',
              options: ['Його сестри схожі на котів.', 'Його сестри люблять котів.'],
              good: 'Так. Are like означає «схожі на».',
              explain: 'Про любов до котів Лео написав би «My sisters like cats», без are. Подивись, чи стоїть are перед like.',
              words: [{ en: 'sisters', uk: 'сестри' }]
            },
            {
              emoji: '💬',
              quote: 'My friends like robots.',
              options: ['Його друзі люблять роботів.', 'Його друзі схожі на роботів.'],
              good: 'Так. Like тут саме є дієсловом «любити».',
              explain: 'Про схожість Лео написав би «My friends are like robots», з are. Подивись, чи стоїть are перед like.',
              words: [{ en: 'robots', uk: 'роботи' }]
            }
          ]
        },
        {
          type: 'write',
          title: 'Напиши Лео про себе',
          voice: 'Напиши два речення: в одному дієслово додаєш ти, в іншому воно вже є.',
          hero: 'max',
          pick: 2,
          topics: [
            {
              id: 'state',
              icon: '🙂',
              label: 'Який або яка ти?',
              start: 'I …',
              check: 'be',
              words: [
                { en: 'tired', uk: 'втомлений, втомлена' },
                { en: 'hungry', uk: 'голодний, голодна' },
                { en: 'happy', uk: 'щасливий, щаслива' },
                { en: 'funny', uk: 'веселий, весела' }
              ]
            },
            {
              id: 'likes',
              icon: '❤️',
              label: 'Що ти любиш або робиш?',
              start: 'I …',
              check: 'verb',
              words: [
                { en: 'like', uk: 'любити' },
                { en: 'play', uk: 'грати' },
                { en: 'read', uk: 'читати' },
                { en: 'live', uk: 'жити' }
              ]
            }
          ],
          sample: {
            en: 'I am calm. I read comics.',
            reason: 'Calm — це яка я, тож додаю am. Read — уже дієслово, тож нічого не додаю.'
          }
        },
        {
          type: 'reward',
          heading: 'Готово!',
          icon: '🍕',
          title: 'Запитай себе: чи є вже дієслово?',
          text: 'Є → I like pizza. Немає → I am hungry.'
        }
      ]
    },
    {
      id: 'my-fish',
      label: 'Епізод 3',
      title: 'My fish',
      subtitle: 'Навіщо дієслову -s?',
      icon: '🐠',
      steps: [
        {
          // без перекладу навмисно: що вийшло насправді, видно з відповіді Лео
          type: 'panel',
          caption: 'Макс розповідає Лео про свою рибку.',
          bg: 'room',
          actors: [{ hero: 'max' }, { emoji: '🐠', name: 'рибка Макса', small: true }],
          bubbles: [
            { by: 0, uk: 'Моя рибка любить музику.', think: true },
            { by: 0, en: 'My fish like music.' }
          ]
        },
        {
          type: 'panel',
          caption: 'Лео уявив цілий акваріум.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 1, en: 'Wow! A fish band!', uk: 'Ого! Гурт із рибок!', picture: '🐠🐠🐠' },
            { by: 0, uk: 'Який гурт? Рибка в мене одна.', think: true }
          ]
        },
        {
          type: 'panel',
          caption: 'Соня читає чат.',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, uk: 'Fish — це і «рибка», і «рибки». Скільки їх, тут підказує дієслово.' },
            { by: 0, uk: 'І що не так із моїм дієсловом?' },
            { by: 1, uk: 'Бракує однієї літери.' }
          ]
        },
        {
          type: 'contrast',
          title: 'Одна рибка чи кілька?',
          intro: 'Українською дієслово теж змінюється: рибка любить, рибки люблять. Англійською треба стежити лише за одним випадком.',
          sides: [
            {
              label: 'Хтось один',
              icon: '🐠🎶',
              scene: 'Рибка одна. Це it.',
              en: 'My fish likes music.',
              mark: 'likes',
              uk: 'Моя рибка любить музику.'
            },
            {
              label: 'Кілька',
              icon: '🐠🐠🐠🎶',
              scene: 'Рибок кілька. Це they.',
              en: 'My fish like music.',
              mark: 'like',
              uk: 'Мої рибки люблять музику.'
            }
          ],
          outro: [
            'Дієслово отримує -s, коли йдеться про когось одного: he, she, it. Після I, you, we, they -s немає.',
            'Не сплутай: у слові friends -s означає «багато». У дієслові -s означає «хтось один».'
          ]
        },
        {
          type: 'panel',
          caption: 'Соня пише про сестру. Ось як вона думає.',
          bg: 'room',
          actors: [{ hero: 'sonya' }, { emoji: '♟️', small: true }],
          bubbles: [
            { by: 0, uk: '«Моя сестра грає в шахи». Сестра одна, це she.', think: true },
            { by: 0, uk: 'Отже, до play додаю -s.', think: true },
            { by: 0, en: 'My sister plays chess.', uk: 'Моя сестра грає в шахи.' }
          ]
        },
        {
          type: 'situation',
          title: 'Допоможи Максові',
          voice: 'Перший крок уже зроблено. Обери речення для Лео.',
          hero: 'max',
          items: [
            {
              emoji: '🎧',
              situation: 'Макс хоче написати: «Мої друзі люблять музику». Друзів кілька, це they. Отже…',
              options: ['My friends like music.', 'My friends likes music.'],
              good: 'Так. Друзів кілька, тож дієслово без -s.',
              explain: 'У слові friends -s уже каже, що друзів багато. А в дієслові -s означає когось одного. Запитай себе: це хтось один?',
              words: [{ en: 'friends', uk: 'друзі' }]
            }
          ]
        },
        {
          type: 'panel',
          caption: 'Макс виправляється.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'sonya' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 0, en: 'My fish likes music.', uk: 'Моя рибка любить музику.' },
            { by: 2, en: 'One fish! My dog likes music too!', uk: 'Одна рибка! Мій пес теж любить музику!' },
            { by: 1, uk: 'От тепер це гурт.' }
          ]
        },
        {
          type: 'situation',
          title: 'Скільки їх?',
          voice: 'Слова fish і sheep не змінюються. Дивись на дієслово.',
          hero: 'leo',
          items: [
            {
              emoji: '🐟',
              quote: 'My fish sleep a lot.',
              options: ['Рибок кілька.', 'Рибка одна.'],
              good: 'Так. Sleep без -s, отже, їх кілька.',
              explain: 'Про одну рибку було б «My fish sleeps a lot». Подивись на кінець дієслова: чи є там -s?',
              words: [
                { en: 'sleep', uk: 'спати' },
                { en: 'a lot', uk: 'багато' }
              ]
            },
            {
              emoji: '🐑',
              quote: 'The sheep likes apples.',
              options: ['Вівця одна.', 'Овець кілька.'],
              good: 'Так. Likes має -s, отже, вівця одна.',
              explain: 'Про кількох було б «The sheep like apples». Подивись на кінець дієслова: чи є там -s?',
              words: [
                { en: 'sheep', uk: 'вівця, вівці' },
                { en: 'apples', uk: 'яблука' }
              ]
            }
          ]
        },
        {
          type: 'situation',
          title: 'Обери речення',
          voice: 'Спершу виріши: це хтось один чи ні?',
          hero: 'sonya',
          items: [
            {
              emoji: '🌍',
              situation: '«Лео живе в Ірландії».',
              options: ['Leo lives in Ireland.', 'Leo live in Ireland.'],
              good: 'Так. Лео один, це he.',
              explain: 'Лео один, його можна замінити на he. Тому дієслову потрібна -s. Запитай себе: це хтось один?',
              words: [{ en: 'live', uk: 'жити' }]
            },
            {
              emoji: '💻',
              situation: '«Мої батьки працюють удома».',
              options: ['My parents work at home.', 'My parents works at home.'],
              good: 'Так. Батьків двоє, це they.',
              explain: 'У слові parents -s каже, що їх двоє. Дієслову -s тоді не потрібна. Запитай себе: це хтось один?',
              words: [
                { en: 'parents', uk: 'батьки' },
                { en: 'work', uk: 'працювати' }
              ]
            },
            {
              emoji: '♟️',
              situation: '«Ми з братом граємо в шахи».',
              options: ['My brother and I play chess.', 'My brother and I plays chess.'],
              good: 'Так. Вас двоє, це we.',
              explain: 'Брат і ти — це вже двоє, тобто we. Тому дієслово без -s. Запитай себе: це хтось один?',
              words: [
                { en: 'brother', uk: 'брат' },
                { en: 'chess', uk: 'шахи' }
              ]
            },
            {
              emoji: '🚲',
              situation: '«Цей велосипед коштує багато».',
              options: ['This bike costs a lot.', 'This bike cost a lot.'],
              good: 'Так. Велосипед один, це it.',
              explain: 'Річ теж може бути «кимось одним»: велосипед — це it. Тому дієслову потрібна -s. Запитай себе: це один предмет?',
              words: [
                { en: 'bike', uk: 'велосипед' },
                { en: 'cost', uk: 'коштувати' }
              ]
            }
          ]
        },
        {
          type: 'input',
          title: 'Впиши сам або сама',
          voice: 'Додай -s там, де вона потрібна. В інших реченнях залиш дієслово як є.',
          hero: 'max',
          items: [
            { emoji: '🥁', prompt: 'Leo ___ the drums.', uk: 'Лео грає на барабанах.', base: 'play', answer: 'plays', explain: 'Лео один, це he. Дієслову потрібна -s.' },
            { emoji: '🎤', prompt: 'My sisters ___ in a band.', uk: 'Мої сестри співають у гурті.', base: 'sing', answer: 'sing', explain: 'Сестер кілька, це they. Дієслово без -s.' },
            { emoji: '☕', prompt: 'My mum ___ coffee.', uk: 'Моя мама п’є каву.', base: 'drink', answer: 'drinks', explain: 'Мама одна, це she. Дієслову потрібна -s.' },
            { emoji: '🏞️', prompt: 'We ___ near the park.', uk: 'Ми живемо біля парку.', base: 'live', answer: 'live', explain: 'Після we дієслово без -s.' }
          ]
        },
        {
          type: 'write',
          title: 'Напиши Лео про своїх',
          voice: 'Напиши одне речення про когось одного й одне про кількох.',
          hero: 'max',
          pick: 2,
          topics: [
            {
              id: 'one',
              icon: '👤',
              label: 'Про когось одного',
              start: 'My friend …',
              check: 'one',
              words: [
                { en: 'like', uk: 'любити' },
                { en: 'play', uk: 'грати' },
                { en: 'draw', uk: 'малювати' },
                { en: 'sing', uk: 'співати' }
              ]
            },
            {
              id: 'many',
              icon: '👥',
              label: 'Про кількох',
              start: 'My friends …',
              check: 'many',
              words: [
                { en: 'like', uk: 'любити' },
                { en: 'play', uk: 'грати' },
                { en: 'live', uk: 'жити' },
                { en: 'cook', uk: 'готувати' }
              ]
            }
          ],
          sample: {
            en: 'My dog runs a lot. My cousins play tennis.',
            reason: 'Пес один, тож runs із -s. Кузенів кілька, тож play без -s.'
          }
        },
        {
          type: 'reward',
          heading: 'Готово!',
          icon: '🐠',
          title: 'Запитай себе: це хтось один?',
          text: 'He, she, it → plays. I, you, we, they → play.'
        }
      ]
    },
    {
      id: 'watches',
      label: 'Епізод 4',
      title: 'Watchs чи watches?',
      subtitle: 'Як записати -s',
      icon: '✍️',
      skillId: 's-ending',
      steps: [
        {
          type: 'panel',
          caption: 'Макс пише про Лео. Телефон підкреслює слово.',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 0, uk: '«Лео дивиться концерти». Лео один, тож watch і -s. Watchs?', think: true },
            { by: 1, uk: 'Спробуй вимовити це вголос: watch-s.' },
            { by: 0, uk: 'Незручно. Ч і С злипаються.' }
          ]
        },
        {
          type: 'contrast',
          title: 'Вимов — і почуєш',
          intro: 'Іноді просту -s важко вимовити. Тоді між звуками ставимо e.',
          sides: [
            {
              label: 'Вимовити легко',
              icon: '📖',
              scene: 'read + s',
              en: 'Leo reads comics.',
              mark: 'reads',
              uk: 'Лео читає комікси.'
            },
            {
              label: 'Вимовити важко',
              icon: '📺',
              scene: 'watch + es',
              en: 'Leo watches concerts.',
              mark: 'watches',
              uk: 'Лео дивиться концерти.'
            }
          ],
          outro: ['Важко після s, sh, ch, x. Там пишемо -es: watches, washes, fixes.']
        },
        {
          type: 'sort',
          title: '-s чи -es?',
          voice: 'Подивись, як закінчується дієслово, і торкнися потрібного закінчення.',
          hero: 'sonya',
          bins: [
            { id: 's', icon: '🙂', label: '-s', color: 'sky', why: 'У кінці немає s, sh, ch чи x. Вимовити легко, тож проста -s.' },
            { id: 'es', icon: '😬', label: '-es', color: 'amber', why: 'У кінці s, sh, ch або x. Просту -s вимовити важко, тож потрібна -es.' }
          ],
          items: [
            { emoji: '✏️', en: 'draw', uk: 'малювати', bin: 's', after: 'draws' },
            { emoji: '📺', en: 'watch', uk: 'дивитися', bin: 'es', after: 'watches' },
            { emoji: '🎤', en: 'sing', uk: 'співати', bin: 's', after: 'sings' },
            { emoji: '🧺', en: 'wash', uk: 'прати, мити', bin: 'es', after: 'washes' },
            { emoji: '🔧', en: 'fix', uk: 'лагодити', bin: 'es', after: 'fixes' },
            { emoji: '🍳', en: 'cook', uk: 'готувати', bin: 's', after: 'cooks' },
            { emoji: '🚌', en: 'miss', uk: 'пропускати', bin: 'es', after: 'misses' }
          ]
        },
        {
          type: 'contrast',
          title: 'Якщо в кінці y',
          intro: 'Подивись на літеру перед y.',
          sides: [
            {
              label: 'Перед y голосна',
              icon: '🎸',
              scene: 'play: перед y стоїть a',
              en: 'Max plays the guitar.',
              mark: 'plays',
              uk: 'Просто додаємо -s.'
            },
            {
              label: 'Перед y приголосна',
              icon: '📚',
              scene: 'study: перед y стоїть d',
              en: 'Sonya studies English.',
              mark: 'studies',
              uk: 'Y змінюємо на i, додаємо -es.'
            }
          ],
          outro: ['Голосні літери: a, e, i, o, u. Решта перед y — приголосні.']
        },
        {
          type: 'sort',
          title: '-ys чи -ies?',
          voice: 'Знайди літеру перед y і торкнися потрібного закінчення.',
          hero: 'max',
          bins: [
            { id: 'ys', icon: '🎸', label: '-ys', color: 'sky', why: 'Перед y стоїть голосна літера. Тоді y лишається, просто додаємо -s.' },
            { id: 'ies', icon: '📚', label: '-ies', color: 'amber', why: 'Перед y стоїть приголосна літера. Тоді y змінюємо на i та додаємо -es.' }
          ],
          items: [
            { emoji: '✈️', en: 'fly', uk: 'літати', bin: 'ies', after: 'flies' },
            { emoji: '😊', en: 'enjoy', uk: 'насолоджуватися', bin: 'ys', after: 'enjoys' },
            { emoji: '😢', en: 'cry', uk: 'плакати', bin: 'ies', after: 'cries' },
            { emoji: '🛒', en: 'buy', uk: 'купувати', bin: 'ys', after: 'buys' },
            { emoji: '💪', en: 'try', uk: 'намагатися', bin: 'ies', after: 'tries' }
          ]
        },
        {
          type: 'panel',
          caption: 'Три слова, які треба просто запам’ятати',
          bg: 'room',
          actors: [{ hero: 'max' }, { hero: 'sonya' }],
          bubbles: [
            { by: 1, en: 'go → goes', uk: 'іти, їхати' },
            { by: 1, en: 'do → does', uk: 'робити' },
            { by: 1, en: 'have → has', uk: 'мати' },
            { by: 0, uk: 'Усього три? Це я подужаю.' }
          ]
        },
        {
          type: 'input',
          title: 'Впиши сам або сама',
          voice: 'Спершу виріши, чи потрібна -s. Потім — як її записати.',
          hero: 'max',
          items: [
            { emoji: '📺', prompt: 'Leo ___ concerts.', uk: 'Лео дивиться концерти.', base: 'watch', answer: 'watches', explain: 'Лео один, тож потрібна -s. Після ch пишемо -es.' },
            { emoji: '📚', prompt: 'My sister ___ English.', uk: 'Моя сестра вивчає англійську.', base: 'study', answer: 'studies', explain: 'Сестра одна. Перед y стоїть приголосна d, тож y → ies.' },
            { emoji: '🎮', prompt: 'My brother ___ video games.', uk: 'Мій брат грає у відеоігри.', base: 'play', answer: 'plays', explain: 'Брат один. Перед y стоїть голосна a, тож просто -s.' },
            { emoji: '🎬', prompt: 'My parents ___ films.', uk: 'Мої батьки дивляться фільми.', base: 'watch', answer: 'watch', explain: 'Батьків двоє, це they. Закінчення взагалі не потрібне.' },
            { emoji: '🚌', prompt: 'Sonya ___ to school by bus.', uk: 'Соня їздить до школи автобусом.', base: 'go', answer: 'goes', explain: 'Соня одна. Go — одне з трьох особливих слів.' },
            { emoji: '👧', prompt: 'Leo ___ two sisters.', uk: 'Лео має двох сестер.', base: 'have', answer: 'has', explain: 'Лео один. Have — одне з трьох особливих слів.' }
          ]
        },
        {
          type: 'write',
          title: 'Розкажи про когось',
          voice: 'Обери одну людину або тварину й напиши про неї два речення.',
          hero: 'sonya',
          pick: 2,
          topics: [
            {
              id: 'first',
              icon: '1️⃣',
              label: 'Перше речення',
              start: 'My friend …',
              check: 'spelling',
              words: [
                { en: 'watch', uk: 'дивитися' },
                { en: 'study', uk: 'вивчати' },
                { en: 'go', uk: 'іти, їхати' }
              ]
            },
            {
              id: 'second',
              icon: '2️⃣',
              label: 'Друге речення',
              start: 'He … або She …',
              check: 'spelling',
              words: [
                { en: 'have', uk: 'мати' },
                { en: 'play', uk: 'грати' },
                { en: 'fix', uk: 'лагодити' }
              ]
            }
          ],
          sample: {
            en: 'My cousin fixes bikes. She has a big workshop.',
            reason: 'Кузина одна, тож потрібна -s. Після x пишемо -es, а have стає has.'
          }
        },
        {
          type: 'panel',
          caption: 'Макс надсилає повідомлення.',
          bg: 'chat',
          actors: [{ hero: 'max' }, { hero: 'leo', name: 'Лео · у мережі' }],
          bubbles: [
            { by: 0, en: 'My friend Leo watches concerts. He plays the drums.', uk: 'Мій друг Лео дивиться концерти. Він грає на барабанах.' },
            { by: 1, en: 'My friend Max writes good English!', uk: 'Мій друг Макс добре пише англійською!' }
          ]
        },
        {
          type: 'reward',
          heading: 'Готово!',
          icon: '✍️',
          title: 'Запитай себе: як закінчується дієслово?',
          text: 's, sh, ch, x → watches. Приголосна + y → studies. Особливі: goes, does, has.'
        }
      ]
    }
  ],
  upcoming: [
    { label: 'Епізод 5', title: 'Я такого не люблю', icon: '🙅' },
    { label: 'Епізод 6', title: 'Питання до Лео', icon: '❓' },
    { label: 'Фінал', title: 'Відеодзвінок', icon: '🎥' }
  ]
}
