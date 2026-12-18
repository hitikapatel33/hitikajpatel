import { experiencePath } from './experience'
import { projectPath } from './projects'

export const expertise = [
  {
    field: 'Quality and testing',
    skills: 'Functional inspection, sine, random and shock testing, discrepancy reporting',
    example: 'Vibration testing',
    path: experiencePath('quality'),
  },
  {
    field: 'Mechanical design',
    skills: 'SolidWorks, AutoCAD, assembly modeling and engineering schematics',
    example: 'Shaker design',
    path: projectPath('shaker-design'),
  },
  {
    field: 'Engineering analysis',
    skills: 'ANSYS Mechanical, finite element analysis, transient thermal modeling and MATLAB',
    example: 'Chamber simulation',
    path: projectPath('thermal-chamber'),
  },
  {
    field: 'Manufacturing',
    skills: 'CNC machinery, blueprint reading, soldering, crimping and wiring harness assembly',
    example: 'Power electronics',
    path: experiencePath('manufacturing'),
  },
  {
    field: 'Automation and programming',
    skills: 'Arduino, C/C++, sensor integration, LCD interfaces and variable-speed fan control',
    example: 'Cooling fan',
    path: projectPath('cooling-fan'),
  },
  {
    field: 'Project management',
    skills: 'Task delegation, milestone tracking, scheduling and volunteer coordination',
    example: 'Community leadership',
    path: '#leadership',
  },
]

export const education = {
  campus: 'Storrs, CT',
  concentration: 'Design and Manufacturing',
  gpa: '3.76 / 4.00',
  coursework: [
    'Applied Thermodynamics', 'Heat Transfer', 'Fluid Dynamics',
    'Linear Systems Theory', 'Differential Equations', 'Circuits',
  ],
}

export const community = {
  organization: 'BAPS Shri Swaminarayan Mandir',
  summary: 'I assign volunteer responsibilities, coordinate schedules across organizing teams and help resolve logistical problems during events. I bring those same habits to senior design, where I coordinate assignments and track milestones.',
  location: 'Milford, CT',
  role: 'Head Outreach Lead',
  dates: 'January 2021–present',
  languages: ['Gujarati', 'Hindi'],
  events: [
    {
      dates: '2024–2026',
      title: 'Charity walkathons',
      description: 'I coordinated volunteer teams and event logistics for annual community walks, helped participants get involved and supported fundraising efforts.',
    },
    {
      dates: '2024',
      title: 'Youth summer camps',
      description: 'I led planning for camps in Springfield, Massachusetts, and Robbinsville, New Jersey. I managed the activity schedules and coordinated the volunteers who ran each session.',
    },
  ],
}
