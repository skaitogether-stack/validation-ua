import { c, i, o } from './build'
import type { Tense } from './types'

export const futureWill: Tense = {
  id: 'future-will',
  title: 'Future Simple (will)',
  ua: 'Майбутній простий',
  symbol: '•  (майбутнє)',
  level: 'A1–A2',
  tagline: 'Рішення прямо зараз, обіцянки й прогнози «я думаю, що…».',
  timeline: 'future',
  when: [
    'Рішення в момент мовлення: It’s cold. I’ll close the window.',
    'Обіцянки й пропозиції: I will help you. I’ll call you later.',
    'Прогнози-думки: I think it will rain tomorrow.',
    'Факти про майбутнє: I will be 13 next year.'
  ],
  markers: ['tomorrow', 'next week / year', 'soon', 'in 2030', 'I think…', 'probably', 'I’m sure…'],
  forms: [
    { label: 'Ствердження', formula: '{s|I / she / they} {a|will} {v|help}', example: 'I will help you.' },
    { label: 'Заперечення', formula: "{s|I / she / they} {a|won't} {v|help}", example: "She won't help." },
    { label: 'Питання', formula: '{a|Will} {s|you / he} {v|help}?', example: 'Will you help me?' }
  ],
  skills: [
    {
      id: 'form',
      kind: 'form',
      title: "will / won't + дієслово",
      problem: "Дитина пише «He will goes», «I will to help» або «I willn't» — додає зайве до will.",
      rule: {
        text: [
          'Will однаковий для всіх осіб: I will, she will, they will.',
          'Після will — дієслово в першій формі, без to і без -s: She will go (не will goes, не will to go).',
          "Заперечення: will not = won't. Питання: Will you…? — Yes, I will. / No, I won't."
        ],
        formula: ['{s|She} {a|will} {v|go}', "{s|We} {a|won't} {v|be} late", '{a|Will} {s|you} {v|come}?'],
        examples: [
          { en: 'I’ll see you tomorrow.', ua: 'Побачимося завтра.' },
          { en: "Don't worry, I won't tell anyone.", ua: 'Не хвилюйся, я нікому не скажу.' },
          { en: 'Will you come to my party? — Yes, I will!', ua: 'Прийдеш на мою вечірку? — Так!' }
        ],
        trap: "Won't — це will not (а не «willn't»). Не плутай з want (хотіти)."
      },
      game: '«Обіцянки»: дитина і батьки по черзі обіцяють щось одне одному (I will clean my room. I will make pancakes). Хто виконав обіцянку до вечора — отримує бал.',
      check: [
        c('My sister ___ 15 next month.', ['will be', 'will is', 'wills be'], 'Will + be (перша форма).'),
        c('Яке речення правильне?', ['He will help you.', 'He will helps you.', 'He will to help you.'], 'Після will — без -s і без to.'),
        i("Зроби заперечення: «I will forget.»", ["I won't forget", 'I will not forget'], "Will not = won't.")
      ],
      exercises: [
        c('They ___ us tomorrow.', ['will visit', 'will visits', 'will to visit'], 'Will + visit.'),
        c("I promise I ___ be late.", ["won't", "willn't", "don't"], "Will not = won't."),
        i('Зроби питання: «She will come.»', ['Will she come'], 'Will виходить на початок.'),
        i('I think it ___ (snow) tomorrow.', ['will snow', "it'll snow"], 'Прогноз з I think → will snow.'),
        c('Will you help me? — Yes, I ___ .', ['will', 'do', 'am'], 'Коротка відповідь: Yes, I will.'),
        o('I will call you after school', 'Я подзвоню тобі після школи.', 'Will + call.'),
        o("We won't go to the beach", 'Ми не підемо на пляж.', "Won't + go."),
        c('Знайди помилку: «Mum will cooks pasta tonight.»', ['cooks → cook', 'will → wills', 'помилки немає'], 'Після will — без -s.')
      ]
    },
    {
      id: 'time-clauses',
      kind: 'meaning',
      title: 'When / if + теперішній час',
      problem: 'Дитина пише «When I will come home, I will call you» — ставить will після when / if (калька з української).',
      rule: {
        text: [
          'Після when, if, before, after, as soon as, until у реченнях про майбутнє вживаємо Present Simple, а не will.',
          'Will залишається лише в головній частині речення: If it rains, we will stay at home.',
          'Українською ми кажемо «коли я прийду» (майбутній), а англійською — «when I come» (теперішній).'
        ],
        formula: ['{x|When} {s|I} {v|come} home, {s|I} {a|will} {v|call} you', '{x|If} {s|it} {v|rain}{e|s}, {s|we} {a|will} {v|stay} at home'],
        examples: [
          { en: 'I will call you when I get home.', ua: 'Я подзвоню, коли прийду додому.' },
          { en: 'If you study, you will pass the test.', ua: 'Якщо будеш учитися, складеш тест.' },
          { en: 'We will start when everybody comes.', ua: 'Почнемо, коли всі прийдуть.' }
        ],
        trap: 'Will після when / if — найпоширеніша помилка україномовних. Перевіряй кожне when / if.'
      },
      game: '«Ланцюжок «якщо»»: перший каже: «If I get a dog, I will walk it every day». Наступний продовжує з кінця: «If I walk it every day, I will be fit…» Хто поставить will після if — пропускає хід.',
      check: [
        c('I will call you when I ___ home.', ['get', 'will get', 'got'], 'Після when про майбутнє — Present Simple.'),
        c('If it ___ tomorrow, we will stay at home.', ['rains', 'will rain', 'rain'], 'Після if — Present Simple: it rains.'),
        c('Яке речення правильне?', ['If you help me, I will help you.', 'If you will help me, I will help you.', 'If you help me, I help you.'], 'If + Present Simple, головна частина — will.')
      ],
      exercises: [
        c('We will go to the park if the weather ___ nice.', ['is', 'will be', 'be'], 'Після if — is.'),
        c('As soon as I ___ the answer, I will tell you.', ['know', 'will know', 'knew'], 'Після as soon as — Present Simple.'),
        i('When she ___ (finish) school, she will be a doctor.', 'finishes', 'When + Present Simple: she finishes.'),
        i('If you ___ (not / hurry), you will be late.', ["don't hurry", 'do not hurry'], "If + don't hurry."),
        c('Mum will be angry if you ___ the window.', ['break', 'will break', 'broke'], 'Після if — Present Simple.'),
        i('I ___ (buy) an ice cream if I have money.', ['will buy', "I'll buy"], 'Головна частина — will buy.'),
        o('If it is sunny we will go swimming', 'Якщо буде сонячно, ми підемо плавати.', 'If + is, will + go.'),
        c('Знайди помилку: «When I will be 18, I will drive a car.»', ['will be → am', 'will drive → drive', 'помилки немає'], 'Після when — Present Simple: When I am 18.')
      ]
    }
  ]
}
