import type { Comic } from './types'

// «Загін Every Day» — комікс про Present Simple. Сценарій і план усіх епізодів:
// docs/comics/present-simple-superheroes.md. Тут — пролог і епізод 1 (прототип формату).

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
    }
  ],
  upcoming: [
    { label: 'Епізод 2', title: 'Бджілка Бі і зайві помічники', icon: '🐝' },
    { label: 'Епізод 3', title: 'S-блискавка Спарк', icon: '⚡' },
    { label: 'Епізод 4', title: 'Щит Ду-Бота', icon: '🛡️' },
    { label: 'Епізод 5', title: 'Допит шпигуна', icon: '🕵️' },
    { label: 'Фінал', title: 'Битва за Серце Звичок', icon: '❤️‍🔥' }
  ]
}
