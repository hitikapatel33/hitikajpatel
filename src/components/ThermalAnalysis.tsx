import { useState } from 'react'
import { EngineeringImage } from './EngineeringImage'

// Tabular data in the ANSYS screenshot, converted from seconds to hours.
const samples = [
  { hour: 0, heaterTemp: 70, insulation: 70, shell: 70 },
  { hour: 1, heaterTemp: 904.8, insulation: 186.4, shell: 93.6 },
  { hour: 2, heaterTemp: 1298.1, insulation: 245.7, shell: 113.2 },
  { hour: 4, heaterTemp: 1590.7, insulation: 318.9, shell: 129.8 },
  { hour: 6, heaterTemp: 1671.4, insulation: 334.7, shell: 136.6 },
  { hour: 8, heaterTemp: 1700, insulation: 338.7, shell: 138.9 },
] as const
const series = [
  { key: 'heaterTemp', label: 'Heating surface', dash: 'none' },
  { key: 'insulation', label: 'Insulation mid-layer', dash: '8 4' },
  { key: 'shell', label: 'Exterior steel shell', dash: '3 3' },
] as const
const x = (hour: number) => 58 + 56 * hour
const y = (degrees: number) => 244 - degrees / 8

export function ThermalAnalysis() {
  const [selected, setSelected] = useState(8)
  const [hover, setHover] = useState<number>()
  const current = samples.find(row => row.hour === (hover ?? selected)) ?? samples[5]

  return (
    <section className="thermal-analysis" aria-labelledby="thermal-title">
      <h2 id="thermal-title">Eight hours of simulated heating</h2>
      <p>ANSYS predicted a 1,700°F heating surface and a 138.9°F exterior at hour eight. The lines connect six simulation samples. Physical testing is planned.</p>
      <div className="thermal-layout">
        <div>
          <p className="label">Temperature (°F)</p>
          <svg viewBox="0 0 528 289" role="img" aria-label="Temperature in degrees Fahrenheit over eight hours. The heating surface rises fastest, followed by the insulation and then the shell."
            onPointerLeave={() => setHover(undefined)}>
            {samples.map(row =>
              <text key={row.hour} x={x(row.hour)} y="272" textAnchor="middle" fill="currentColor">{row.hour}h</text>
            )}
            {[0, 450, 900, 1350, 1800].map(temp =>
              <g key={temp}>
                <text x="48" y={y(temp) + 5} textAnchor="end" fill="currentColor">{temp}</text>
                <path d={`M58 ${y(temp)}H506`} stroke="var(--line)" />
              </g>
            )}
            <path d={`M${x(current.hour)} 19V244`} stroke="currentColor" opacity=".5"/>
            {series.map(({ key, dash }) =>
              <g key={key} className={key}>
                <polyline points={samples.map(row => x(row.hour) + ',' + y(row[key])).join(' ')}
                  stroke="currentColor" strokeDasharray={dash} strokeWidth="3" fill="none" />
                {samples.map(row =>
                  <circle key={row.hour} cx={x(row.hour)} cy={y(row[key])} r={row.hour === current.hour ? 6 : 3.5} fill="currentColor" />
                )}
              </g>
            )}
            {samples.map((row, i) => {
              const start = x(((samples[i-1]?.hour ?? -1) + row.hour) / 2)
              const end = x(((samples[i+1]?.hour ?? 9) + row.hour) / 2)
              return <rect key={row.hour} x={start} y="10" width={end-start} height="245" fill="transparent"
                onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(row.hour) }}
                onClick={() => setSelected(row.hour)} />
            })}
          </svg>
          <fieldset onFocus={() => setHover(undefined)}>
            <legend className="label">Simulated time</legend>
            <div className="figure-options">
              {samples.map(row =>
                <label key={row.hour}>
                  <input type="radio" name="hours" checked={selected === row.hour} onChange={() => setSelected(row.hour)} />
                  <span>{row.hour} h</span>
                </label>
              )}
            </div>
          </fieldset>
          <dl aria-live="polite" aria-atomic="true">
            {series.map(({ key, label }) =>
              <div key={key} className={key}>
                <dt>{label}</dt>
                <dd>{current[key].toFixed(1)}°F</dd>
              </div>
            )}
          </dl>
        </div>
        <EngineeringImage image={{
          src: import.meta.env.BASE_URL + 'projects/thermal-analysis.webp',
          alt: 'ANSYS transient thermal contour plot, heating curves and data table at 28,800 seconds',
          width: 1758, height: 1336,
        }} caption="ANSYS transient thermal analysis · Serpentine heating layout" />
      </div>
    </section>
  )
}
