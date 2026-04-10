export type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  github: string | null
  featured: boolean
}

export type Capability = {
  id: string
  title: string
  description: string
  color: string
  technologies: { name: string; level: number }[]
}

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
  link: string | null
}

export type EducationItem = {
  degree: string
  major: string
  university: string
  period: string
  highlights: string[]
}

export type Certification = {
  name: string
  issuer: string
  date: string
  credentialUrl: string
}

export type SkillBadge = {
  name: string
  color: string
}

export type ContactLink = {
  label: string
  value: string
  href: string
  copyable: boolean
}

export type PortfolioContent = {
  projects: Project[]
  capabilities: Capability[]
  experiences: ExperienceItem[]
  education: EducationItem[]
  contactLinks: ContactLink[]
}
