import { Canvas } from '@react-three/fiber'
import type { Vertical } from '../../data/syntheticScenario'
import type { CompanionVisualState } from '../companionVisualState'
import { LaProtocola3DModel } from './LaProtocola3DModel'

type LaProtocola3DCanvasProps = {
  reducedMotion: boolean
  vertical: Vertical
  visualState: CompanionVisualState
}

export function LaProtocola3DCanvas({
  reducedMotion,
  vertical,
  visualState,
}: LaProtocola3DCanvasProps) {
  const isExpressive = visualState === 'expressive'
  const isDestination = vertical === 'Movement & Recovery'
  const warmLight = isDestination ? '#c7e5df' : '#ffd7a0'
  const rimLight = isDestination ? '#77c8df' : '#f4a88e'
  const coreLight = isDestination ? '#8ed6ce' : '#ffc36a'

  return (
    <Canvas
      camera={{ fov: 34, position: [0, 0.28, 5.35] }}
      className="companion-3d-canvas"
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        premultipliedAlpha: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={isExpressive ? 0.72 : 0.55} />
      <hemisphereLight
        color={warmLight}
        groundColor="#120d0a"
        intensity={isExpressive ? 1.05 : 0.78}
      />
      <directionalLight
        color={warmLight}
        intensity={isExpressive ? 2.2 : 1.55}
        position={[2.4, 3.1, 3.8]}
      />
      <pointLight
        color={coreLight}
        distance={5.5}
        intensity={isExpressive ? 1.9 : 1.15}
        position={[0.1, 0.2, 2.1]}
      />
      <directionalLight
        color={rimLight}
        intensity={isExpressive ? 1.05 : 0.72}
        position={[-2.4, 1.6, -2.2]}
      />
      <LaProtocola3DModel
        reducedMotion={reducedMotion}
        vertical={vertical}
        visualState={visualState}
      />
    </Canvas>
  )
}
