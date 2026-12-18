import { projectPath } from '../content/projects'
import { useState } from 'react'

// Portfolio p. 6. Thicknesses are exaggerated for legibility.
const layers = [
  { label: 'Carbon steel', thickness: '1/8 in', y: 20, depth: 8, offset: 95, texture: 'grain' },
  { label: 'Ceramic fiber', thickness: '4 in', y: 115, depth: 56, offset: 8, texture: 'fiber' },
  { label: 'Fiber board', thickness: '1 in', y: 252, depth: 20, offset: -73, texture: 'hatch' },
]

export function MaterialStudy() {
  const [open, setOpen] = useState(true)
  return (
    <figure className="study">
      <svg viewBox="0 0 610 478" role="img" aria-labelledby="materials-title">
        <title id="materials-title">Conceptual chamber wall layers, from 1/8 inch carbon steel through 4 inches of ceramic fiber blanket to 1 inch of fiber board. Not to scale.</title>
        <defs>
          <pattern id="fiber" width="16" height="12" patternUnits="userSpaceOnUse">
            <path d="M1 2l4 3m4 4 5-2M7 1l4 2M1 11l3-3" stroke="currentColor" strokeWidth=".7" opacity=".55"/>
          </pattern>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 5 5 0" stroke="currentColor" opacity=".45"/>
          </pattern>
          <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse">
            <path d="M0 2h7" stroke="currentColor" opacity=".32"/>
          </pattern>
        </defs>
        <g stroke="currentColor" fill="none" opacity=".55" strokeDasharray="5 6">
          <path d="M46 119v253M278 20v252M446 92v252M214 191v253"/>
        </g>
        {layers.map(({ label, thickness, y, depth, offset, texture }, index) => (
          <g key={label} style={{ transform: 'translateY(' + (y + (open ? 0 : offset)) + 'px)' }} className="sheet">
            <g stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round">
              <path d={`M46 99v${depth}l168 72v-${depth}Z`} fill="var(--face)"/>
              <path d={`M214 171v${depth}l232-99v-${depth}Z`} fill="var(--edge)"/>
              <path d={`M46 99v${depth}l168 72 232-99v-${depth}l-232 99Z`} fill={'url(#' + texture + ')'} />
              <g transform="matrix(1 -.427 .84 .36 46 99)">
                <rect width="232" height="200" fill={index === 0 ? 'var(--metal)' : 'var(--paper)'}/>
                <rect width="232" height="200" fill={'url(#' + texture + ')'} opacity=".55"/>
                {index === 0 && <g fill="none" strokeWidth=".9">
                  <rect x="7" y="7" width="218" height="186"/>
                  {[16, 116, 216].map(x => [16,184].map(cy =>
                    <circle key={x + '-' + cy} cx={x} cy={cy} r="4" fill="var(--paper)"/>))}
                </g>}
              </g>
            </g>
            <g className="leader" opacity={open ? 1 : 0} fill="currentColor">
              <circle cx="374" cy="78" r="4"/>
              <path d="M374 78l77-39h128" stroke="currentColor" fill="none"/>
              <text x="579" y="29" textAnchor="end">{label}</text>
              <text x="579" y="61" textAnchor="end" fontSize="15">{thickness}</text>
            </g>
          </g>
        )).reverse()}
      </svg>
      <figcaption className="flex items-center justify-between gap-2">
        <div className="study-caption">
          <span className="font-mono">FIG. 01</span>
          <a href={import.meta.env.BASE_URL + projectPath('thermal-chamber')}>Chamber wall concept <span aria-hidden="true">↗</span></a>
        </div>
        <button aria-label={open ? 'Assemble chamber layers' : 'Explode chamber layers'} onClick={() => setOpen(!open)} className="flex items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="18">
            <path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>
          </svg>
          {open ? 'Assemble' : 'Explode'}
        </button>
      </figcaption>
    </figure>
  )
}
