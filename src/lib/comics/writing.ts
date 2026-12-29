import type { WriteCheck } from '../../data/comics/types'

// М'яка перевірка власних речень: шукає лише ту помилку, про яку був епізод, і повертає підказку
// або undefined. Повну граматику не перевіряє й може помилитися, тому учень завжди може лишити своє.

const VERBS = 'like|love|play|live|read|draw|watch|cook|eat|sing|dance|swim|skate|run|work|help|want|listen|go|have'
const NOT_VERBS = 'tired|hungry|happy|sad|funny|bored|busy|ready|calm|angry|cold|ill|fourteen|thirteen|twelve|fifteen|at'
const ADVERBS = new Set(['always', 'sometimes', 'often', 'usually', 'never', 'really', 'also'])
const NOUNS = new Set(['friend', 'brother', 'sister', 'mum', 'mom', 'mother', 'dad', 'father', 'cousin', 'teacher', 'grandma', 'grandpa', 'cat', 'dog', 'fish', 'parrot', 'hamster'])

const endsWithS = (word?: string) => !!word && /[^s]s$/.test(word)

function afterAdverbs(words: string[], from: number): string | undefined {
  let k = from
  while (ADVERBS.has(words[k])) k++
  return words[k]
}

function checkGeneral(text: string): string | undefined {
  if (/\b(am|are)\s+\w+ing\b|'(m|re)\s+\w+ing\b/i.test(text))
    return 'Так Лео подумає, що це відбувається в цю мить. А ти розповідаєш про себе взагалі. Яка форма тут потрібна?'
  if (!/^(I|We)\s+\w+/i.test(text)) return 'Почни з I або We і додай дієслово.'
}

function checkBe(text: string): string | undefined {
  if (new RegExp(`^(I am|I'm|We are|We're)\\s+(${VERBS})\\b`, 'i').test(text))
    return 'У реченні вже є дієслово, тож am чи are зайве. Тут напиши, який або яка ти, без дії.'
  if (!/^(I am|I'm|We are|We're)\s+\w+/i.test(text)) return 'Чи є в реченні дієслово? Якщо ти пишеш, який або яка ти, потрібне am: I am …'
}

function checkVerb(text: string): string | undefined {
  if (/^(I am|I'm|We are|We're)\b/i.test(text)) return 'Чи є тут уже дієслово, наприклад like або play? Якщо так, am чи are зайве.'
  if (!/^(I|We)\s+\w+/i.test(text)) return 'Почни з I або We і додай дієслово.'
  if (new RegExp(`^(I|We)\\s+(${NOT_VERBS})\\b`, 'i').test(text)) return 'Це слово каже, який або яка ти. Воно не дієслово. Що ти любиш або робиш?'
}

function checkOne(words: string[]): string | undefined {
  if (['i', 'we', 'you', 'they'].includes(words[0])) return 'Напиши про когось одного: He, She, My friend або ім’я.'
  let verb = 1
  if (['my', 'our', 'the'].includes(words[0])) {
    if (endsWithS(words[1])) return 'Тут ідеться про кількох. Напиши про когось одного.'
    const noun = words.findIndex(w => NOUNS.has(w))
    verb = noun > 0 ? noun + 1 : 2
  }
  if (!endsWithS(afterAdverbs(words, verb))) return 'Тут ідеться про когось одного. Чого бракує в кінці дієслова?'
}

function checkMany(words: string[]): string | undefined {
  if (['he', 'she', 'it', 'i'].includes(words[0])) return 'Напиши про кількох: They або My friends.'
  let verb = 1
  if (!['they', 'we'].includes(words[0])) {
    const and = words.indexOf('and')
    const plural = words.findIndex(endsWithS)
    if (and > 0) verb = and + (words[and + 1] === 'my' ? 3 : 2)
    else if (plural >= 0) verb = plural + 1
    else return 'Напиши про кількох: They або My friends.'
  }
  const word = afterAdverbs(words, verb)
  if (!word) return 'Додай дієслово: що вони роблять?'
  if (endsWithS(word)) return 'Їх кілька, тож дієслову -s не потрібна. Вона для когось одного.'
}

function checkSpelling(text: string): string | undefined {
  if (/(sh|ch|x|ss)s\b/i.test(text)) return 'Спробуй вимовити це дієслово. Після s, sh, ch, x потрібно -es.'
  if (/[bcdfghjklmnpqrstvwxz]ys\b/i.test(text)) return 'Подивись на літеру перед y. Якщо це приголосна, y → ies.'
  if (/\b(gos|dos|haves)\b/i.test(text)) return 'Це одне з трьох особливих слів: goes, does, has.'
}

export function checkSentence(raw: string, check: WriteCheck): string | undefined {
  const text = raw.replace(/[’ʼ`]/g, "'").trim()
  if (!text) return 'Напиши одне речення англійською.'
  const words = text.toLowerCase().replace(/[^a-z'\s]/g, '').split(/\s+/)
  switch (check) {
    case 'general':
      return checkGeneral(text)
    case 'be':
      return checkBe(text)
    case 'verb':
      return checkVerb(text)
    case 'one':
      return checkOne(words)
    case 'many':
      return checkMany(words)
    case 'spelling':
      return checkSpelling(text) ?? checkOne(words)
  }
}
