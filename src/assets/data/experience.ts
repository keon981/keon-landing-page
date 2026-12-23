import type { UiKey } from "@/i18n/utils"

export interface Experience {
  role: UiKey
  company: UiKey
  bullets: UiKey[]
  from: string // 'YYYY.MM'
  to: string | null // null = present
}

export const experiences: Experience[] = [
  {
    role: "experience.efai.role",
    company: "experience.efai.company",
    bullets: [
      "experience.efai.bullets.0",
      "experience.efai.bullets.1",
      "experience.efai.bullets.2",
      "experience.efai.bullets.3",
      "experience.efai.bullets.4",
    ],
    from: "2023.04",
    to: "2026.06",
  },
]
