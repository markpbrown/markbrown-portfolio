import type { LinkItem } from './types'

const links = {
  cv: `${import.meta.env.BASE_URL}Mark-Brown-CV.pdf`,
  github: 'https://github.com/markpbrown/markpbrown',
  linkedIn: 'https://www.linkedin.com/in/mark-brown-69ba803a8/',
  email: 'markpbrown007@gmail.com',
} as const

export const profile = {
  name: 'Mark Brown',
  greeting: 'Hello, I am',
  role: 'Software Engineer',
  scrollHint: 'Scroll to start',
}

export const heroLinks: LinkItem[] = [
  { label: 'Open CV', href: links.cv },
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedIn },
]

export const contact = {
  title: 'Get in touch',
  links: [
    { label: 'Email', href: `mailto:${links.email}`, detail: links.email },
    { label: 'LinkedIn', href: links.linkedIn, detail: 'Mark Brown' },
    { label: 'GitHub', href: links.github, detail: 'markpbrown' },
  ] satisfies LinkItem[],
}
