import { lazy, Suspense, useState } from 'react'
import type { Vertical } from '../../data/syntheticScenario'
import type { CompanionVisualState } from '../companionVisualState'
import { Companion3DErrorBoundary } from './Companion3DErrorBoundary'

const LaProtocola3DPreview = lazy(() => import('./LaProtocola3DPreview.lazy'))

type CompanionModeDisclosureProps = {
  stateLabel: string
  vertical: Vertical
  visualState: CompanionVisualState
}

function PreviewUnavailable() {
  return (
    <div className="companion-3d-fallback" role="status">
      <strong>The real-time 3D preview is unavailable.</strong>
      <span>The approved premium manifestation remains active.</span>
    </div>
  )
}

export function CompanionModeDisclosure({
  stateLabel,
  vertical,
  visualState,
}: CompanionModeDisclosureProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="companion-mode" aria-labelledby="companion-mode-title">
      <div className="companion-mode-header">
        <div>
          <p className="eyebrow">Premium manifestation</p>
          <h3 id="companion-mode-title">Approved visual direction</h3>
          <p>
            The dark-source state remains the default public-facing companion. The GLB
            preview is optional and technical.
          </p>
        </div>
        <button
          aria-controls="companion-3d-preview"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? 'Close 3D runtime preview' : 'View real-time 3D runtime'}
        </button>
      </div>

      {isOpen && (
        <div className="companion-3d-preview" id="companion-3d-preview">
          <div className="companion-3d-preview-header">
            <div>
              <p className="eyebrow">3D runtime preview</p>
              <h3>Blender asset v0.2 - production refinement in progress</h3>
            </div>
            <p>
              Same companion identity, same current state, optional real-time
              technical pipeline.
            </p>
          </div>
          <Companion3DErrorBoundary fallback={<PreviewUnavailable />}>
            <Suspense
              fallback={
                <div className="companion-3d-fallback" role="status">
                  <strong>Loading real-time 3D runtime...</strong>
                  <span>The dark-source premium manifestation remains active.</span>
                </div>
              }
            >
              <LaProtocola3DPreview
                stateLabel={stateLabel}
                vertical={vertical}
                visualState={visualState}
              />
            </Suspense>
          </Companion3DErrorBoundary>
        </div>
      )}
    </section>
  )
}
