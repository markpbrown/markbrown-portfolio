import simulatorImage from '@/assets/images/vr.webp'
import type { Project } from './types'

export const project: Project = {
  fileName: 'vr-simulator.unity',
  title: 'VR Job Interview Simulator',
  subtitle: 'University capstone (group project)',
  image: {
    src: simulatorImage,
    alt: "The simulator's interview room, with a question on the wall and scored feedback",
    width: 960,
    height: 561,
  },
  paragraphs: [
    'A VR job interview simulator built in Unity for the Meta Quest 3. It helps people bridge the gap between technical knowledge and real-world communication confidence.',
    'Users pick a job category and difficulty. The AI interviewer adapts its questions, then gives feedback on vocal delivery and answers.',
    'A dashboard tracks progress, with separate admin and user roles.',
  ],
  technologies: ['VR', 'C#', 'Unity', 'Firebase', 'Google Gemini', 'Speech-to-Text'],
}
