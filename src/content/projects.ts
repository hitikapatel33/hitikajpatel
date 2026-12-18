import type { Project } from '../types/portfolio'

export type CaseStudy = Project & {
  illustration: 'heater' | 'controller' | 'fan' | 'shaker'
  caption: string
  focus: string
  sections: NonNullable<Project['sections']>
  furtherChecks?: { title: string; method: string }[]
  checks?: { parameter: string; target: string; model: string; planned: string }[]
}

export const projects: CaseStudy[] = [
  {
    slug: 'thermal-chamber',
    preview: {
      kind: 'image',
      image: {
        src: 'projects/chamber-sketch.webp', width: 1316, height: 862,
        alt: 'Dimensioned chamber concept with a raised lid, overhead heating elements and wheeled support frame',
      },
      caption: 'Concept sketch of the glass-fusing chamber with the lid open.',
    },
    title: 'High-temperature thermal metal chamber for glass fusing',
    discipline: 'Thermal design',
    role: 'Senior design team manager',
    dates: 'September 2026 – April 2027 (planned)',
    status: 'in progress',
    focus: 'ANSYS simulation',
    illustration: 'heater',
    caption: 'Conceptual comparison of three heating zones with serpentine or straight elements.',
    tools: ['SolidWorks', 'ANSYS Mechanical', 'Kanthal A-1'],
    summary: 'Our team is designing a chamber for Architectural Metals LLC that can reach 1,700°F while keeping the outside of the steel shell below 140°F.',
    contributions: [
      'I coordinate meetings, assign responsibilities and track milestones with our team, faculty advisors and sponsor.',
      'I develop SolidWorks assemblies and run steady-state and transient thermal analyses in ANSYS.',
      'I compare insulation materials for thermal performance, durability, cost and safety, and contribute to the three-zone heating design.',
    ],
    sections: [
      {
        heading: 'Keeping the heat inside',
        body: 'We compared insulation materials and thicknesses to keep the exterior below 140°F while limiting weight and cost. We selected a 1/8-inch carbon steel shell, a 4-inch ceramic fiber blanket and 1 inch of fiber board. With a project budget of about $8,000, we also considered bulk purchasing and materials available through UConn.',
      },
      {
        heading: 'Choosing a heating pattern',
        body: 'We compared straight and serpentine heating layouts in transient thermal models. The serpentine layout better matched our exterior temperature and cooldown requirements. The design uses 2 mm Kanthal A-1 wire wound into coils and enclosed in quartz tubing.',
      },
      {
        heading: 'Controlling three heating zones',
        body: 'Our proposed control system pairs a PID controller with three solid-state relays and three Type K thermocouples per zone. The thermocouples monitor coil temperature. The design also calls for a separate high-limit thermocouple and an emergency stop. We proposed working with UConn’s electrical engineering department during installation.',
      },
      {
        heading: 'Interpreting the model',
        body: 'We started the model at a uniform 70°F and held ambient temperature constant. We modeled resistance heating as a uniform internal heat source and included conduction and radiation at the exterior. The simulation shows heat spreading from the coils across the lid while the insulation limits heat transfer to the shell. The exterior prediction sits just 1.1°F below the limit. Checking that small margin on the physical chamber is a priority.',
      },
    ],
    checks: [
      { parameter: 'Chamber temperature', target: 'Reach 1,700°F', model: '1,700°F', planned: 'Internal Type K thermocouples' },
      { parameter: 'Exterior surface', target: 'Below 140°F', model: '138.9°F', planned: 'Surface thermocouples and infrared imaging' },
      { parameter: 'Cooldown from 1,700°F', target: 'Reach 400°F within 8 hours', model: 'Predicted to meet the cooldown target', planned: 'Record thermocouple readings throughout cooldown' },
    ],
    furtherChecks: [
      {
        title: 'Heat distribution',
        method: 'Compare thermocouple readings across the three heating zones and the working surface to check for uneven heating.',
      },
      {
        title: 'Structural integrity',
        method: 'Compare the structural analysis in ANSYS Mechanical with a physical inspection of the assembly.',
      },
      {
        title: 'Heater performance',
        method: 'Check electrical performance with a multimeter and a power meter rated for the system.',
      },
    ],
  },
  {
    slug: 'apex-control',
    title: 'APEX Series vibration control system analysis',
    discipline: 'Vibration control',
    focus: 'Configuration checks',
    illustration: 'controller',
    caption: 'Conceptual signal path from a controller through an amplifier to a shaker.',
    tools: ['APEX Series', 'Vibration controllers', 'Power amplifiers'],
    summary: 'For a vibration test to run as intended, the controller, amplifier and shaker have to communicate. My work focused on hardware configuration and checking those connections.',
    contributions: [
      'I developed controller hardware configurations for real-time vibration test control.',
      'I assisted engineers in validating communication between the controller, amplifier and shaker.',
    ],
    sections: [
      {
        heading: 'Configuring the controller',
        body: 'The hardware needed to support multiple test modes, including random, sine, shock and shock response spectrum (SRS). My part of the work was setting up the controller hardware for those modes.',
      },
      {
        heading: 'Checking the signal path',
        body: 'The controller sends a command to the amplifier, which drives the shaker. I helped check communication across that chain. This check addresses whether the components work together. Evaluating a shaker’s response against a particular test specification is a separate step.',
      },
    ],
  },
  {
    slug: 'cooling-fan',
    preview: {
      kind: 'image',
      image: {
        src: 'projects/fan-prototype.webp', width: 802, height: 988,
        alt: 'Arduino Uno wired to a breadboard, small fan and LCD displaying temperature and fan speed',
      },
      caption: 'The assembled prototype displays the sensor reading and fan setting on a two-line LCD.',
    },
    title: 'Temperature-controlled cooling fan automation system',
    discipline: 'Automation',
    dates: 'November 2026',
    status: 'completed',
    focus: 'Physical test',
    illustration: 'fan',
    caption: 'Illustration of the brushless cooling fan. Blade motion is illustrative.',
    tools: ['Arduino Uno', 'Arduino IDE', 'C/C++', 'DHT22', 'I²C LCD'],
    summary: 'I built a cooling system that adjusts fan speed as ambient temperature changes and displays the current temperature without requiring manual adjustment.',
    contributions: [
      'I designed and assembled the circuit on a breadboard, using jumper wires to connect the Arduino Uno, DHT22 temperature and humidity sensor, 16 × 2 I²C display and 5 V brushless DC fan.',
      'I wrote the control logic in C/C++ using the Arduino IDE to read the temperature, update the display and vary the fan speed.',
      'I troubleshot electrical connections, sensor communication and display issues.',
    ],
    sections: [
      {
        heading: 'Making the input visible',
        body: 'The sensor reading served two purposes. It set the input for the fan control logic and supplied the number on the LCD. Watching the display gave me a way to compare the temperature the controller was reading with the fan’s response.',
      },
      {
        heading: 'Testing the prototype',
        body: 'I varied the temperature around the sensor and checked each step of the system. The DHT22 detected the change, the display updated and the fan sped up as the temperature rose. This demonstrated automatic operation under the conditions I tested.',
      },
    ],
  },
  {
    slug: 'shaker-design',
    title: 'Shaker system design',
    discipline: 'Electromechanical design',
    focus: 'Design and assembly',
    illustration: 'shaker',
    caption: 'Conceptual view of a cylindrical assembly. Geometry is illustrative.',
    tools: ['Engineering schematics', 'Power amplifiers', 'Electrodynamic shakers'],
    summary: 'I helped design and assemble H-Series and R-Series electrodynamic shaker systems and worked on power amplifier schematics for shaker testing.',
    contributions: [
      'I assisted with shaker schematics and assembly and helped check operation against the specified force range.',
      'I developed power amplifier schematics for equipment used to test shaker systems.',
      'I worked with experienced engineers to refine designs using test results and manufacturing feedback.',
    ],
    sections: [
      {
        heading: 'Connecting design to assembly',
        body: 'The shaker and its test equipment were two parts of my work. For the shaker, I supported the team with schematics and assembly. On the amplifier side, I developed schematics with energy efficiency as a design goal.',
      },
      {
        heading: 'Reviewing the design',
        body: 'Force range was a functional requirement for the shaker. Reviewing test results alongside feedback from manufacturing helped us consider both how the system performed and how the design came together on the assembly floor.',
      },
    ],
  },
]

export function projectPath(slug: string) {
  return `projects/${slug}/`
}
