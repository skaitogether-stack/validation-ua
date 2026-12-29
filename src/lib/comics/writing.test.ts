import { describe, expect, it } from 'vitest'
import { checkAboutMe } from './writing'

describe('checkAboutMe', () => {
  it('приймає речення про себе взагалі', () => {
    expect(checkAboutMe('I play the guitar.')).toBeUndefined()
    expect(checkAboutMe('we skate')).toBeUndefined()
    expect(checkAboutMe('I like swimming.')).toBeUndefined()
  })
  it('пояснює форму «в цю мить», зокрема з типографським апострофом', () => {
    expect(checkAboutMe("I'm playing the guitar.")).toMatch(/цю мить/)
    expect(checkAboutMe('We’re playing chess')).toMatch(/цю мить/)
    expect(checkAboutMe('I am drawing')).toMatch(/цю мить/)
  })
  it('просить почати з I або We', () => {
    expect(checkAboutMe('Play guitar')).toMatch(/I або We/)
    expect(checkAboutMe('  ')).toMatch(/Напиши/)
  })
})
