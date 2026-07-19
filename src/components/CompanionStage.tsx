import type { Vertical } from '../data/syntheticScenario'

type CompanionStageProps = {
  vertical: Vertical
  stateText: string
}

export function CompanionStage({ vertical, stateText }: CompanionStageProps) {
  const isDestination = vertical === 'Movement & Recovery'

  return (
    <section
      className={isDestination ? 'companion companion-destination' : 'companion'}
      aria-labelledby="companion-title"
    >
      <div className="companion-orbit" aria-hidden="true">
        <div className="companion-core">
          <span className="companion-ridge companion-ridge-one" />
          <span className="companion-ridge companion-ridge-two" />
          <span className="companion-glow" />
        </div>
      </div>
      <div className="companion-copy">
        <p className="eyebrow">La Protocola</p>
        <h2 id="companion-title">Continuity companion</h2>
        <p>{stateText}</p>
        <dl>
          <div>
            <dt>Active vertical</dt>
            <dd>{vertical}</dd>
          </div>
          <div>
            <dt>Implementation</dt>
            <dd>Temporary companion representation. 3D GLB integration follows in the next checkpoint.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
