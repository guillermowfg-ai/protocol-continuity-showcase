import type { Vertical } from '../../data/syntheticScenario'
import type { CompanionVisualState } from '../companionVisualState'
import { LaProtocola3DCanvas } from './LaProtocola3DCanvas'
import { useReducedMotion } from './useReducedMotion'

type LaProtocola3DPreviewProps = {
  stateLabel: string
  vertical: Vertical
  visualState: CompanionVisualState
}

export default function LaProtocola3DPreview({
  stateLabel,
  vertical,
  visualState,
}: LaProtocola3DPreviewProps) {
  const reducedMotion = useReducedMotion()

  return (
    <div
      aria-describedby="companion-3d-description"
      aria-label="La Protocola real-time 3D runtime preview"
      className={`companion-3d-stage companion-3d-${visualState}`}
      role="img"
    >
      <div className="companion-3d-aura" aria-hidden="true" />
      <LaProtocola3DCanvas
        reducedMotion={reducedMotion}
        vertical={vertical}
        visualState={visualState}
      />
      <p className="companion-3d-caption" id="companion-3d-description">
        Real Blender GLB v0.2 preview. Current state: {stateLabel}. Active
        vertical: {vertical}. Production refinement remains in progress.
      </p>
    </div>
  )
}
