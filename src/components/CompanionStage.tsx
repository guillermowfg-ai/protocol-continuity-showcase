import type { Vertical } from '../data/syntheticScenario'
import { CompanionModeDisclosure } from './companion/CompanionModeDisclosure'
import type { CompanionVisualState } from './companionVisualState'

type CompanionStageProps = {
  vertical: Vertical
  stateText: string
  stateLabel: string
  stateDescription: string
  visualState: CompanionVisualState
}

const companionSources: Record<CompanionVisualState, string> = {
  resting: '/companion/la-protocola-resting-dark-source.png',
  expressive: '/companion/la-protocola-expressive-dark-source.png',
}

export function CompanionStage({
  vertical,
  stateText,
  stateLabel,
  stateDescription,
  visualState,
}: CompanionStageProps) {
  const isDestination = vertical === 'Movement & Recovery'
  const companionClassName = [
    'companion',
    isDestination ? 'companion-destination' : '',
    `companion-state-${visualState}`,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      className={companionClassName}
      aria-labelledby="companion-title"
    >
      <div className="companion-stage" aria-label={`La Protocola ${visualState} visual state`}>
        <div className="companion-aura" aria-hidden="true" />
        <div className="companion-ring companion-ring-one" aria-hidden="true" />
        <div className="companion-ring companion-ring-two" aria-hidden="true" />
        <div className="companion-image-shell">
          <img
            alt={`La Protocola in ${visualState} dark-source visual state`}
            className="companion-source-image"
            decoding="async"
            fetchPriority="high"
            loading="eager"
            data-source-reference={`/companion/la-protocola-${visualState}-dark-source.png`}
            src={companionSources[visualState]}
          />
        </div>
      </div>
      <div className="companion-copy">
        <p className="eyebrow">La Protocola</p>
        <h2 id="companion-title">Continuity companion</h2>
        <p>{stateText}</p>
        <p className="companion-state-copy">{stateDescription}</p>
        <dl>
          <div>
            <dt>Visual state</dt>
            <dd>{stateLabel}</dd>
          </div>
          <div>
            <dt>Active vertical</dt>
            <dd>{vertical}</dd>
          </div>
          <div>
            <dt>Implementation</dt>
            <dd>Final dark-source manifestation is the default. Optional GLB runtime preview is available below.</dd>
          </div>
        </dl>
      </div>
      <CompanionModeDisclosure
        stateLabel={stateLabel}
        vertical={vertical}
        visualState={visualState}
      />
    </section>
  )
}
