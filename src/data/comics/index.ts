import { presentSimpleComic } from './present-simple'
import type { Comic } from './types'

export * from './types'
export { HEROES } from './heroes'

export const comics: Comic[] = [presentSimpleComic]

export function getComic(tenseId: string): Comic | undefined {
  return comics.find(c => c.tenseId === tenseId)
}
