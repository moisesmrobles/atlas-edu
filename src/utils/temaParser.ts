const EDUCAPLAY_REGEX = /__EP(\d+)(?:\.pdf)?$/i

export interface ParsedTema {
  displayName: string
  educaPlayId: string | null
}

export function parseTemaFileName(fileName: string): ParsedTema {
  const safeName = fileName?.trim() ?? ''
  const educaPlayMatch = safeName.match(EDUCAPLAY_REGEX)
  const educaPlayId = educaPlayMatch?.[1] ?? null

  const displayName = safeName
    .replace(/\.pdf$/i, '')
    .replace(/__EP\d+(?:\.pdf)?$/i, '')
    .replace(/_/g, ' ')
    .trim()

  return {
    displayName: displayName || 'Tema sin título',
    educaPlayId,
  }
}

export function getEducaPlayUrl(educaPlayId: string): string {
  return `https://www.educaplay.com/game/${educaPlayId}-`
}
