import type { Profile } from '../types/portfolio'

export const profile: Profile = {
  name: 'Hitika Patel',
  monogram: 'HP',
  portrait: {
    src: 'photos/hitika-uconn.webp',
    width: 640,
    height: 848,
    alt: 'Hitika Patel in front of the UConn College of Engineering backdrop',
    placement: 'about',
    focalPoint: '50% 40%',
  },
  email: 'hitikap3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hitika-patel/',
  resume: 'Hitika-Patel-Resume.pdf',
  tagline: 'Where precision meets purpose.',
  introduction: 'I’m pursuing quality engineering. At Unholtz-Dickie, I test vibration systems against engineering specifications. At UConn, I lead a team designing a thermal chamber for glass fusing.',
  degree: 'Mechanical Engineering',
  university: 'University of Connecticut',
  expectedGraduation: 'May 2027',
}

export const disciplines = [
  { title: 'Quality Engineering', detail: 'Vibration testing and inspection' },
  { title: 'Mechanical Design', detail: 'SolidWorks and thermal analysis' },
  { title: 'Manufacturing', detail: 'Electromechanical assembly' },
]
