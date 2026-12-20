import type { DetailedPanelContent, Education, PanelContent } from './types'

export const about: PanelContent = {
  title: 'About me',
  paragraphs: [
    'I am a software engineer with a passion for coding and problem-solving. I thrive on being challenged and always strive for continuous improvement by learning new skills to overcome technical obstacles.',
    'I believe that a strong work ethic and determination form the foundation for success.',
  ],
}

export const education: Education = {
  title: 'Education',
  qualification: 'Bachelor of Information Technology',
  facts: [
    { label: 'Result', value: 'Cum laude' },
    { label: 'Focus', value: 'Software development' },
    { label: 'Campus', value: 'Belgium Campus iTversity' },
    { label: 'Years', value: '2023 to 2025' },
  ],
}

export const guitar: DetailedPanelContent = {
  title: 'I am also a touring guitarist',
  paragraphs: [
    'I have performed as a professional touring session guitarist across South Africa, from small bars to some of the biggest festival stages in the country.',
  ],
  details: [
    { term: 'Resilience', lines: ['Performing in high-pressure, fast-paced environments.'] },
    { term: 'Adaptability', lines: ['Learning new material quickly before every show.'] },
    { term: 'Reliability', lines: ['Punctual, prepared and on top of the travel logistics.'] },
  ],
}
