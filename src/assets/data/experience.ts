export interface Experience {
  i18nKey: 'efai' // experience.<i18nKey>.role / .company / .bullets
  from: string // 'YYYY.MM'
  to: string | null // null = present
}

export const experiences: Experience[] = [
  {
    i18nKey: 'efai',
    from: '2023.04',
    to: '2026.06',
  },
]
