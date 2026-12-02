import { c, i, o } from './build'
import type { Tense } from './types'

export const pastSimple: Tense = {
  id: 'past-simple',
  title: 'Past Simple',
  ua: 'Минулий простий',
  symbol: '•  (минуле)',
  level: 'A1–A2',
  tagline: 'Завершена дія в минулому, коли відомо або зрозуміло «коли».',
  timeline: 'past',
  when: [
    'Дія завершилась у минулому: I visited my granny yesterday.',
    'Кілька дій одна за одною: He came home, ate and went to bed.',
    'Звичка в минулому: When I was small, I played with dolls.'
  ],
  markers: ['yesterday', 'last week / year', '… ago', 'in 2020', 'when I was 7', 'then', 'that day'],
  forms: [
    { label: 'Ствердження', formula: '{s|I / he / they} {v|play}{e|ed}  ·  {s|I / he / they} {v|went} (2-га форма)', example: 'We played. We went.' },
    { label: 'Заперечення', formula: "{s|I / he / they} {a|didn't} {v|play / go}", example: "She didn't go." },
    { label: 'Питання', formula: '{a|Did} {s|you / she} {v|play / go}?', example: 'Did you go?' }
  ],
  skills: [
    {
      id: 'was-were',
      kind: 'form',
      title: 'was / were',
      problem: 'Дитина плутає was і were або пише «I was go» — ставить was там, де потрібне звичайне дієслово в минулому.',
      rule: {
        text: [
          'Am / is у минулому → was. Are → were.',
          'I / he / she / it → was. We / you / they → were.',
          "Заперечення: wasn't, weren't. Питання: Was she…? Were you…?",
          'Як і в теперішньому: якщо є звичайне дієслово — was/were не потрібні. «I was go» — помилка, правильно «I went».'
        ],
        formula: ['{s|I / he / she / it} {a|was} at home', '{s|we / you / they} {a|were} at school'],
        examples: [
          { en: 'I was ill last week.', ua: 'Минулого тижня я хворів.' },
          { en: 'We were in Lviv in summer.', ua: 'Влітку ми були у Львові.' },
          { en: 'Were you tired? — Yes, I was.', ua: 'Ти втомився? — Так.' }
        ],
        trap: 'You — завжди were, навіть коли це одна людина: You were right!'
      },
      game: '«Де ти був?» Батьки називають час (yesterday at 5, last Sunday, in June). Дитина відповідає повним реченням: «I was at the swimming pool». Потім питає батьків: «Where were you…?»',
      check: [
        c('My friends ___ at the cinema yesterday.', ['were', 'was', 'are'], 'My friends = they → were.'),
        c('I ___ ten years old in 2024.', ['was', 'were', 'did'], 'I → was.'),
        c('Яке речення правильне?', ['We went to the park.', 'We were go to the park.', 'We was went to the park.'], 'Є дієслово go → went, were не потрібне.')
      ],
      exercises: [
        c('The weather ___ great last weekend.', ['was', 'were', 'is'], 'The weather = it → was.'),
        c('___ you at school yesterday?', ['Were', 'Was', 'Did'], 'You → were.'),
        c('Tom and Ann ___ late for the lesson.', ['were', 'was', 'did'], 'Tom and Ann = they → were.'),
        i("Зроби заперечення: «She was happy.»", ["She wasn't happy", 'She was not happy'], "Was + not = wasn't."),
        i('Зроби питання: «They were at home.»', ['Were they at home'], 'Were виходить на початок.'),
        c('Was the film interesting? — No, it ___ .', ["wasn't", "didn't", "weren't"], "No, it wasn't."),
        o('Where were you last night', 'Де ти був учора ввечері?', 'Where + were + you.'),
        o('My grandpa was a pilot', 'Мій дідусь був пілотом.', 'Grandpa = he → was.')
      ]
    },
    {
      id: 'regular',
      kind: 'spelling',
      title: 'Правильні дієслова: -ed',
      problem: 'Дитина забуває -ed або пише «stoped», «studyed», «playd».',
      rule: {
        text: [
          'Правильні дієслова в минулому отримують -ed: work → worked. Однаково для всіх осіб (I, she, they).',
          'Закінчується на -e → тільки -d: live → lived, dance → danced.',
          'Приголосна + y → -ied: study → studied, cry → cried. Голосна + y → -ed: play → played.',
          'Короткий склад «приголосна-голосна-приголосна» → подвоюємо: stop → stopped, plan → planned.'
        ],
        formula: ['{v|work}{e|ed}', '{v|stud}{e|ied}', '{v|stop}{e|ped}'],
        examples: [
          { en: 'We watched a film yesterday.', ua: 'Учора ми дивилися фільм.' },
          { en: 'She studied for the test.', ua: 'Вона готувалася до тесту.' },
          { en: 'The bus stopped near our house.', ua: 'Автобус зупинився біля нашого будинку.' }
        ],
        trap: 'У минулому немає -s: «He playeds» не буває. He played, she played, they played.'
      },
      game: '«Учорашній день»: дитина розповідає про вчорашній день, використовуючи щонайменше 5 правильних дієслів (watched, played, cooked, walked, talked). За кожне правильно сказане дієслово — фішка.',
      check: [
        i('stop → ___', 'stopped', 'Короткий склад — подвоюємо p.'),
        i('study → ___', 'studied', 'Приголосна + y → -ied.'),
        i('Yesterday I ___ (play) basketball.', 'played', 'Голосна + y → просто -ed.')
      ],
      exercises: [
        i('watch → ___', 'watched', 'Просто -ed.'),
        i('live → ___', 'lived', 'Закінчується на -e → -d.'),
        i('cry → ___', 'cried', 'Приголосна + y → -ied.'),
        i('plan → ___', 'planned', 'Подвоюємо n.'),
        i('enjoy → ___', 'enjoyed', 'Голосна + y → -ed.'),
        i('Last summer we ___ (travel) to the mountains.', ['travelled', 'traveled'], 'Британський правопис: travelled (американський — traveled).'),
        i('She ___ (dance) at the party.', 'danced', 'Dance → danced.'),
        c('Обери правильне:', ['He tried to help.', 'He tryed to help.', 'He tryd to help.'], 'Приголосна + y → -ied: tried.')
      ]
    },
    {
      id: 'irregular',
      kind: 'spelling',
      title: 'Неправильні дієслова',
      problem: 'Дитина пише «goed», «buyed», «I go yesterday» — не знає форм неправильних дієслів.',
      rule: {
        text: [
          'Неправильні дієслова мають особливу 2-гу форму, її треба вивчити: go → went, see → saw, buy → bought.',
          'Вчимо по 5–7 дієслів на тиждень і повторюємо: таблиця неправильних дієслів не вивчається за один вечір.',
          'Групи легше запам’ятати: bought / brought / thought / caught; drink → drank, swim → swam, sing → sang.'
        ],
        examples: [
          { en: 'I went to the zoo and saw a giraffe.', ua: 'Я ходив у зоопарк і бачив жирафа.' },
          { en: 'Mum bought a new phone.', ua: 'Мама купила новий телефон.' },
          { en: 'We ate pizza and drank juice.', ua: 'Ми їли піцу й пили сік.' }
        ],
        trap: 'Найчастіші: go–went, have–had, do–did, see–saw, come–came, get–got, make–made, take–took, eat–ate, buy–bought.'
      },
      game: '«Пінг-понг дієсловами»: батьки кидають м’ячик і кажуть дієслово (go), дитина ловить і відповідає другою формою (went). Помилка — дієслово йде в «колоду повторення» на завтра.',
      check: [
        i('go → ___', 'went', 'Go — неправильне: went.'),
        i('Yesterday I ___ (buy) a new book.', 'bought', 'Buy — неправильне: bought.'),
        c('We ___ a great film last night.', ['saw', 'seed', 'seen'], 'See → saw (2-га форма).')
      ],
      exercises: [
        i('have → ___', 'had', 'Have → had.'),
        i('eat → ___', 'ate', 'Eat → ate.'),
        i('take → ___', 'took', 'Take → took.'),
        i('come → ___', 'came', 'Come → came.'),
        i('write → ___', 'wrote', 'Write → wrote.'),
        i('think → ___', 'thought', 'Think → thought.'),
        i('My dad ___ (make) pancakes on Sunday.', 'made', 'Make → made.'),
        i('I ___ (get) a present for my birthday.', 'got', 'Get → got.'),
        c('She ___ a song at the concert.', ['sang', 'singed', 'sung'], 'Sing → sang (2-га форма), sung — 3-тя.'),
        c('He ___ his keys.', ['lost', 'losed', 'loosed'], 'Lose → lost.')
      ]
    },
    {
      id: 'did',
      kind: 'form',
      title: "Заперечення й питання з did",
      problem: "Дитина пише «Did you went?», «I didn't saw» — після did ставить другу форму.",
      rule: {
        text: [
          "Помічник минулого часу — did. Заперечення: didn't. Питання: Did …?",
          'Did «забирає» минуле собі, тому дієслово повертається в першу форму: Did you go? (не went). I didn’t see (не saw).',
          "Короткі відповіді: Yes, I did. / No, I didn't."
        ],
        formula: ["{s|I} {a|didn't} {v|go}", '{a|Did} {s|you} {v|go}?', '{x|Where} {a|did} {s|she} {v|go}?'],
        examples: [
          { en: "I didn't see him yesterday.", ua: 'Я не бачив його вчора.' },
          { en: 'Did you like the film? — Yes, I did.', ua: 'Тобі сподобався фільм? — Так.' },
          { en: 'What did you do at the weekend?', ua: 'Що ти робив на вихідних?' }
        ],
        trap: '«Did he went?» — подвійне минуле. Did уже показує минуле, дієслову не треба: Did he go?'
      },
      game: '«Детектив»: батьки — детектив, питають про вчорашній день: «Did you eat sweets? What did you do after school?» Дитина відповідає. Потім дитина допитує батьків.',
      check: [
        c('___ you go to the party?', ['Did', 'Were', 'Do'], 'Питання в Past Simple — з did.'),
        c('Яке речення правильне?', ["I didn't see the message.", "I didn't saw the message.", "I not saw the message."], "Після didn't — перша форма: see."),
        i('Зроби питання: «She called you.»', ['Did she call you'], 'Did + she + call (без -ed).')
      ],
      exercises: [
        i("Зроби заперечення: «We played football.»", ["We didn't play football", 'We did not play football'], "Didn't + play."),
        i("Зроби заперечення: «He went home.»", ["He didn't go home", 'He did not go home'], "Didn't + go (не went)."),
        i('Зроби питання: «They bought a car.»', ['Did they buy a car'], 'Did + they + buy.'),
        c('What ___ you ___ for breakfast?', ['did … eat', 'did … ate', 'were … eat'], 'Did + eat (перша форма).'),
        c('Did your sister call? — Yes, she ___ .', ['did', 'was', 'called'], 'Yes, she did.'),
        o('Where did you spend your holidays', 'Де ти провів канікули?', 'Where + did + you + spend.'),
        o("I didn't understand the question", 'Я не зрозумів питання.', "Didn't + understand."),
        c('Знайди помилку: «Did you saw my bag?»', ['saw → see', 'Did → Do', 'помилки немає'], 'Після did — перша форма: see.')
      ]
    }
  ]
}
