import type { Job } from './types'

export const job: Job = {
  fileName: 'experience.md',
  company: 'Codehesion',
  role: 'Junior Software Engineer',
  website: { label: 'Visit website', href: 'https://codehesion.com/' },
  paragraphs: [
    'I work at Codehesion, a South African custom software development company in Irene, Centurion. The company builds, rescues and modernises web, mobile, AI and enterprise software for businesses.',
  ],
  exposureTitle: 'What working here exposes me to',
  exposure: [
    { label: 'Projects', value: 'New builds, project rescues and legacy modernisation' },
    { label: 'AI', value: 'AI development, and projects accelerated with AI tools' },
    { label: 'Fields', value: 'Fintech, retail, hospitality, logistics, mining and healthcare' },
  ],
}
