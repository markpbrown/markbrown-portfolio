import { chapters } from '@/story'

export const navigation = [
  { label: 'about', href: '#about', chapter: chapters.about, activeOn: [chapters.about] },
  {
    label: 'projects',
    href: '#projects',
    chapter: chapters.projects,
    activeOn: [chapters.work, chapters.projects],
  },
  { label: 'contact', href: '#contact', chapter: chapters.contact, activeOn: [chapters.contact] },
].map((item) => ({ ...item, activeOn: new Set<number>(item.activeOn) }))
