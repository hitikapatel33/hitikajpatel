import type { Experience } from '../types/portfolio'

// Résumé and portfolio pp. 12–13 describe one internship across two summers.
export const internship = {
  employer: 'Unholtz-Dickie Corporation',
  role: 'Mechanical Engineering Intern',
  dates: 'May 2025–present',
  location: 'Wallingford, CT',
}

export const rotations = [
  {
    ...internship,
    slug: 'quality',
    discipline: 'Quality Engineering',
    title: 'Vibration testing and inspection',
    period: 'Second summer',
    summary: 'I tested power amplifiers and slip tables against engineering specifications and customer requirements. When a reading fell outside the expected range, I worked with engineers to investigate the discrepancy.',
    tools: ['Vibration controller software', 'Engineering specifications', 'Test records'],
    contributions: [
      'Performed functional checks and quality inspections on electrodynamic vibration systems.',
      'Monitored frequency ranges, sweep times and spectra during sine, random and shock testing.',
      'Documented test results and communicated manufacturing concerns to engineers.',
    ],
    sections: [
      {
        heading: 'What did I check during a test?',
        body: 'I connected the system to the monitors and selected the required mode in the vibration controller software. For a sine sweep, I checked the frequency range and sweep time against the specification. I also monitored the spectrum display for unexpected readings.',
      },
      {
        heading: 'How did we investigate a discrepancy?',
        body: 'An unexpected reading gave us a starting point. I reviewed the test data with engineers to look for component failures or inconsistencies in the assembly. Depending on the issue, the investigation could involve examining the hardware or reviewing the design.',
      },
      {
        heading: 'How did the findings reach manufacturing?',
        body: 'I recorded the results, completed the discrepancy paperwork and notified the manufacturing team responsible for the assembly. That gave the team a record of the issue to use when considering corrective actions.',
      },
    ],
  },
  {
    ...internship,
    slug: 'manufacturing',
    discipline: 'Manufacturing Engineering',
    title: 'Electromechanical assembly',
    period: 'First summer',
    summary: 'I assembled power amplifier components, soldered connections and routed wiring harnesses. Working in compact assemblies taught me to consider how a technician would reach each connection.',
    tools: ['Engineering schematics', 'Soldering', 'Terminal crimping', 'Mechanical fasteners'],
    contributions: [
      'Mounted power modules and electrical components on a metal baseplate and heat sink assembly.',
      'Assembled power resistors and capacitors using fasteners and insulating materials.',
      'Crimped ring terminals, soldered connections and routed wiring for access to the assembly.',
    ],
    sections: [
      {
        heading: 'What did I look for during installation?',
        body: 'I used engineering schematics to understand the connections. As I installed components, I paid attention to their alignment and spacing, particularly where resistors and capacitors shared a compact assembly.',
      },
      {
        heading: 'Why did wire routing matter?',
        body: 'The route of a harness affected which components I could reach. I organized the wiring around the mounted components so the connections remained accessible during assembly.',
      },
      {
        heading: 'What carried over into quality testing?',
        body: 'When I returned to test power amplifiers, I could relate the equipment on the test bench to the parts I had handled the previous summer. That experience gave me specific questions to ask about connections and component placement during an investigation.',
      },
    ],
  },
] satisfies (Experience & { period: string; location: string })[]

export function experiencePath(slug: string) {
  return `experience/${slug}/`
}
