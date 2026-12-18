import { useState } from 'react'
import type { CaseStudy } from '../content/projects'
import { ProjectDrawing } from './ProjectDrawing'

const studies = {
  heater: {
    label: 'Heating layout',
    options: [
      ['Serpentine', 'The team selected three serpentine heating zones after comparing the thermal models.'],
      ['Straight', 'The alternative layout used straight heating runs. Both drawings show the pattern only, without temperature data.'],
    ],
  },
  controller: {
    label: 'Signal path',
    options: [
      ['Controller', 'The controller generates the command for the selected vibration test.'],
      ['Amplifier', 'The power amplifier takes the controller signal and supplies the drive power.'],
      ['Shaker', 'The shaker converts the electrical drive into mechanical motion.'],
    ],
  },
  fan: {
    label: 'Fan demonstration',
    options: [
      ['Stopped', 'Select a speed to explore how the fan responds. The illustration uses no measured RPM values.'],
      ['Lower', 'At a lower temperature the controller commands a lower fan speed.'],
      ['Higher', 'In the physical test, the fan sped up as the DHT22 sensed a rise in temperature.'],
    ],
  },
  shaker: {
    label: 'Assembly view',
    options: [
      ['Exploded', 'Separating the layers shows the alignment of the mounting holes.'],
      ['Assembled', 'The layers share a central axis. This sketch illustrates alignment without reproducing a specific shaker design.'],
    ],
  },
} as const

export function ProjectFigure({ project }: { project: CaseStudy }) {
  const [step, setStep] = useState(0)
  const study = studies[project.illustration]
  const option = study.options[step] ?? study.options[0]
  return (
    <figure className="interactive-figure">
      <ProjectDrawing project={project} step={step} />
      <figcaption>
        <fieldset>
          <legend className="label">{study.label}</legend>
          <div className="figure-options">
            {study.options.map(([name], index) =>
              <label key={name}>
                <input type="radio" name={project.slug} checked={step === index}
                  onChange={() => setStep(index)} />
                <span>{name}</span>
              </label>
            )}
          </div>
        </fieldset>
        <p aria-live="polite">{option[1]}</p>
      </figcaption>
    </figure>
  )
}
