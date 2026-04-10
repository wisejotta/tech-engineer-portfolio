export const sectionKeys = [
  "projects",
  "capabilities",
  "experiences",
  "education",
  "contactLinks",
] as const

export type SectionKey = (typeof sectionKeys)[number]
