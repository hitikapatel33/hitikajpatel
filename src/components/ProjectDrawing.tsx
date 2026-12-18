import type { CaseStudy } from '../content/projects'

type DrawingProps = { step: number }

function Heater({ step }: DrawingProps) {
  return (
    <g transform="matrix(.92 -.26 .56 .5 46 127)">
      <path d="M0 0v186h324v-12H0Z" fill="var(--rule)"/>
      <rect width="324" height="174" fill="var(--canvas)" />
      <rect x="7" y="7" width="310" height="160" />
      {[0, 1, 2].map(zone =>
        <g key={zone} transform={`translate(${23 + zone * 97} 20)`}>
          {step === 1 ? [0, 18, 36, 54, 72].map(x =>
            <path key={x} className="coil" strokeWidth="5" d={`M${x} 0v134`} />
          ) : (
            <>
              <path className="coil" strokeWidth="5" d="M0 0v122a9 9 0 0 0 18 0V12a9 9 0 0 1 18 0v110a9 9 0 0 0 18 0V12a9 9 0 0 1 18 0v122"/>
              <circle r="4" fill="currentColor"/><circle cx="72" cy="134" r="4" fill="currentColor"/>
            </>
          )}
        </g>
      )}
    </g>
  )
}

function Fan() {
  return (
    <g transform="translate(250 130)">
      <rect x="-102" y="-102" width="204" height="204" rx="12" fill="var(--canvas)"/>
      <circle r="96"/><circle r="91"/>
      {[0, 90, 180, 270].map(angle =>
        <circle key={angle} transform={`rotate(${angle})`} cx="88" cy="88" r="6"/>
      )}
      <g className="rotor">
        {Array.from({ length: 7 }, (_, i) =>
          <path key={i} transform={`rotate(${i * 360 / 7})`} fill="var(--panel)"
            d="M-14 -20Q-47 -61 -9 -86Q17 -89 40 -76Q8 -67 9 -21Z"/>
        )}
        <circle r="26" fill="var(--canvas)"/><circle r="20"/>
      </g>
    </g>
  )
}

function Shaker() {
  return (
    <g transform="translate(250 0)">
      <path d="M0 10v240M-72 51v146M72 51v146" strokeDasharray="5 6"/>
      {[180, 114, 48].map((y, i) =>
        <g key={y} transform={`translate(0 ${y})`} className={'disc disc-' + i}>
          <path fill="var(--panel)" d="M-92 0v25a92 28 0 0 0 184 0V0"/>
          <ellipse rx="92" ry="28" fill="var(--canvas)"/>
          <ellipse rx="48" ry="15" fill="var(--panel)"/>
          {Array.from({length: 12}, (_, n) =>
            <ellipse key={n} cx={72 * Math.cos(n * Math.PI / 6)} cy={22 * Math.sin(n * Math.PI / 6)} rx="4" ry="1.8"/>
          )}
        </g>
      )}
    </g>
  )
}

function Controller({ step }: DrawingProps) {
  return (
    <g>
      <path className="signal" d="M138 124h58m-9-6 9 6-9 6m116-6h58m-9-6 9 6-9 6"/>
      {['Controller', 'Amplifier', 'Shaker'].map((label, i) =>
        <g key={label} transform={`translate(${28 + i * 166} 86)`}>
          <rect className="stage" width="110" height="76" fill="var(--canvas)" strokeWidth={step === i ? 4 : 1.6}/>
          {step === i && <path fill="currentColor" d="M48 -18h14l-7 9z"/>}
          <text x="55" y="108" textAnchor="middle" fill="currentColor" stroke="none">{label}</text>
        </g>
      )}
      <path d="M42 124h13q13-51 28 0t28 0h13M229 99l46 25-46 25zM212 124h17m46 0h12M390 102h50m-44 6v31h38v-31zM388 146h54"/>
    </g>
  )
}

const drawings = { heater: Heater, controller: Controller, fan: Fan, shaker: Shaker }

export function ProjectDrawing({ project, step = -1 }: { project: CaseStudy; step?: number }) {
  const Drawing = drawings[project.illustration]
  return (
    <svg className="project-drawing" data-mode={step} style={{ viewTransitionName: 'drawing-' + project.slug }} viewBox="0 0 500 260" role="img" aria-label={project.caption}
      stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <Drawing step={step} />
    </svg>
  )
}
