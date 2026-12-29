import { describe, expect, it } from 'vitest'
import { checkSentence } from './writing'
import type { WriteCheck } from '../../data/comics/types'

const ok = (check: WriteCheck, ...texts: string[]) => {
  for (const text of texts) expect(checkSentence(text, check), text).toBeUndefined()
}
const bad = (check: WriteCheck, hint: RegExp, ...texts: string[]) => {
  for (const text of texts) expect(checkSentence(text, check), text).toMatch(hint)
}

describe('checkSentence', () => {
  it('general: взагалі, а не в цю мить', () => {
    ok('general', 'I play the guitar.', 'we skate', 'I like swimming.')
    bad('general', /цю мить/, "I'm playing the guitar.", 'We’re playing chess', 'I am drawing')
    bad('general', /I або We/, 'Play guitar')
    bad('general', /Напиши/, '  ')
  })
  it('be: потрібне am / are, коли дієслова немає', () => {
    ok('be', 'I am tired.', 'I’m fourteen', 'We are happy')
    bad('be', /потрібне am/, 'I tired')
    bad('be', /вже є дієслово/, 'I am like pizza')
  })
  it('verb: am / are зайве, коли дієслово вже є', () => {
    ok('verb', 'I like pizza.', 'We live in Kyiv')
    bad('verb', /зайве/, 'I am like pizza', "I'm play chess")
    bad('verb', /не дієслово/, 'I hungry')
  })
  it('one: -s, коли йдеться про когось одного', () => {
    ok('one', 'She plays chess.', 'My friend likes cats', 'My best friend always plays chess', 'Leo sings', 'My fish likes music')
    bad('one', /бракує/, 'She play chess', 'My friend like cats', 'Leo sing')
    bad('one', /одного/, 'My friends like cats', 'They play')
  })
  it('many: без -s, коли їх кілька', () => {
    ok('many', 'They play chess.', 'My friends like cats', 'My parents always cook', 'Leo and Sonya sing', 'My brother and my sister draw')
    bad('many', /не потрібна/, 'My friends likes cats', 'They plays')
    bad('many', /кількох/, 'She plays')
  })
  it('spelling: -es, -ies і особливі слова', () => {
    ok('spelling', 'Leo watches films', 'My friend studies English', 'She goes home', 'She plays chess', 'He has a dog')
    bad('spelling', /-es/, 'Leo watchs films')
    bad('spelling', /ies/, 'She studys English')
    bad('spelling', /особливих/, 'He gos home', 'He haves a dog')
  })
})
