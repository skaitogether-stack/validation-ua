// М'яка перевірка речення «про себе взагалі» (Present Simple з I / We).
// Повертає підказку або undefined. Повну граматику не перевіряє — лише те, чого вчив епізод.
export function checkAboutMe(raw: string): string | undefined {
  const text = raw.replace(/[’ʼ`]/g, "'").trim()
  if (!text) return 'Напиши одне речення англійською.'
  if (/\b(am|are)\s+\w+ing\b|'(m|re)\s+\w+ing\b/i.test(text))
    return 'Так Лео подумає, що це відбувається в цю мить. А ти розповідаєш про себе взагалі. Яка форма тут потрібна?'
  if (!/^(I|We)\s+\w+/i.test(text)) return 'Почни з I або We і додай дієслово.'
  return undefined
}
