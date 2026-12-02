import { c, i, o } from './build'
import type { Tense } from './types'

export const goingTo: Tense = {
  id: 'going-to',
  title: 'be going to',
  ua: 'Плани й очевидне майбутнє',
  symbol: '→•',
  level: 'A1–A2',
  tagline: 'Те, що ти вже вирішив зробити, і те, що от-от станеться.',
  timeline: 'plan',
  when: [
    'План, рішення ухвалене заздалегідь: I am going to visit my granny on Sunday.',
    'Майбутнє, яке видно вже зараз: Look at the clouds! It is going to rain.'
  ],
  markers: ['tomorrow', 'next weekend', 'this summer', 'Look!', 'I’ve decided…'],
  forms: [
    { label: 'Ствердження', formula: '{s|I} {a|am going to} {v|play}  ·  {s|she} {a|is going to} {v|play}  ·  {s|they} {a|are going to} {v|play}', example: 'She is going to play.' },
    { label: 'Заперечення', formula: "{s|I} {a|'m not going to}  ·  {s|she} {a|isn't going to}  ·  {s|they} {a|aren't going to} + {v|play}", example: "They aren't going to play." },
    { label: 'Питання', formula: '{a|Is} {s|she} / {a|Are} {s|you} {a|going to} {v|play}?', example: 'Are you going to play?' }
  ],
  skills: [
    {
      id: 'form',
      kind: 'form',
      title: 'am / is / are going to + дієслово',
      problem: 'Дитина пише «I going to play», «She is going to plays» або «I am going play» — губить am/is/are, to або додає -s.',
      rule: {
        text: [
          'Три обов’язкові частини: am / is / are + going to + дієслово в першій формі.',
          'Am / is / are обираємо так само, як у Present Continuous: I am, she is, they are.',
          "Заперечення: isn't / aren't / 'm not going to. Питання: Are you going to…? What is she going to do?"
        ],
        formula: ['{s|I} {a|am going to} {v|watch} a film', '{s|He} {a|is going to} {v|buy} a bike', '{x|What} {a|are} {s|you} {a|going to} {v|do}?'],
        examples: [
          { en: 'We are going to have a picnic on Saturday.', ua: 'У суботу ми влаштуємо пікнік.' },
          { en: "I'm not going to tell him.", ua: 'Я не збираюся йому казати.' },
          { en: 'What are you going to do in summer?', ua: 'Що ти збираєшся робити влітку?' }
        ],
        trap: 'У розмовній мові кажуть «gonna», але в школі пишемо going to.'
      },
      game: '«Плани на вихідні»: кожен член родини розповідає 3 плани (I am going to…). Потім дитина переказує чужі плани: «Dad is going to…, Mum is going to…».',
      check: [
        c('I ___ visit my aunt next week.', ['am going to', 'going to', 'am going'], 'Am + going to + visit.'),
        c('Яке речення правильне?', ['She is going to buy a dress.', 'She is going to buys a dress.', 'She going to buy a dress.'], 'Is + going to + buy (без -s).'),
        i('Зроби питання: «They are going to move.»', ['Are they going to move'], 'Are виходить на початок.')
      ],
      exercises: [
        c('We ___ paint the fence tomorrow.', ['are going to', 'is going to', 'going to'], 'We → are going to.'),
        c('My brother ___ learn to drive.', ['is going to', 'are going to', 'going to'], 'My brother = he → is going to.'),
        i("Зроби заперечення: «He is going to play.»", ["He isn't going to play", 'He is not going to play', "He's not going to play"], "Is + not = isn't."),
        i('I ___ (watch) a new film tonight. (going to)', ['am going to watch', "I'm going to watch"], 'Am going to watch.'),
        c('What ___ you going to cook?', ['are', 'do', 'will'], 'Are + you + going to.'),
        o('We are going to fly to Spain', 'Ми полетимо до Іспанії (плануємо).', 'Are + going to + fly.'),
        o('What is she going to wear', 'Що вона збирається вдягти?', 'What + is + she + going to + wear.'),
        c('Знайди помилку: «I am going to visits Kyiv.»', ['visits → visit', 'am → is', 'помилки немає'], 'Після going to — без -s.')
      ]
    },
    {
      id: 'will-vs-going-to',
      kind: 'contrast',
      title: 'will чи going to?',
      problem: 'Дитина не розуміє різниці між «I will» і «I am going to» та обирає навмання.',
      rule: {
        text: [
          'Going to — план, вирішений ДО розмови: I have bought tickets. I am going to see the film.',
          'Will — рішення, яке з’явилося просто ЗАРАЗ: The phone is ringing. — I’ll answer it!',
          'Going to — є доказ просто перед очима: Look at the clouds! It is going to rain.',
          'Will — думка, прогноз без доказів: I think it will rain tomorrow.'
        ],
        examples: [
          { en: "We're out of milk. — Really? I'll buy some.", ua: 'Молоко закінчилось. — Справді? Я куплю. (рішення зараз)' },
          { en: "I know. I'm going to buy some after school.", ua: 'Знаю. Я збираюся купити після школи. (план)' },
          { en: "Be careful! You're going to fall!", ua: 'Обережно! Ти зараз упадеш! (видно)' }
        ],
        trap: 'Запитай себе: «Я вирішив це раніше чи щойно?» Раніше — going to. Щойно — will.'
      },
      game: '«Миттєве рішення»: батьки описують ситуацію (I dropped my pen; It’s so hot), дитина реагує рішенням з will: «I’ll pick it up!». Потім батьки питають про плани, дитина відповідає з going to.',
      check: [
        c("I've bought paint. I ___ paint my room.", ['am going to', 'will', 'paint'], 'Фарба вже куплена — це план → going to.'),
        c('The phone is ringing. — I ___ answer it!', ['will', 'am going to', 'answer'], 'Рішення прийнято щойно → will.'),
        c('Look at that car! It ___ crash!', ['is going to', 'will', 'crashes'], 'Видно просто зараз → going to.')
      ],
      exercises: [
        c("I'm thirsty. — I ___ get you some water.", ['will', 'am going to', 'get'], 'Рішення в момент розмови → will.'),
        c("We ___ visit Paris in May. We've booked a hotel.", ['are going to', 'will', 'visit'], 'Готель заброньовано — план → going to.'),
        c('I think Ukraine ___ win the match.', ['will', 'is going to', 'wins'], 'I think → думка, прогноз → will.'),
        c('Look at the sky! It ___ snow.', ['is going to', 'will', 'snows'], 'Ознаки видно зараз → going to.'),
        c("This bag is heavy. — I ___ help you!", ['will', 'am going to', 'help'], 'Пропозиція допомоги щойно → will.'),
        c('Why did you buy flour? — I ___ make a cake.', ['am going to', 'will', 'make'], 'Купив борошно, бо план → going to.'),
        c('Яке речення про миттєве рішення?', ["Oh, it's dark. I'll turn on the light.", "I'm going to study medicine.", "It's going to rain."], 'Рішення прийнято в момент, коли стало темно.')
      ]
    }
  ]
}
