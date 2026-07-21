import { useGLTF } from '@react-three/drei/core/Gltf.js'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Vertical } from '../../data/syntheticScenario'
import type { CompanionVisualState } from '../companionVisualState'

const modelPath = '/companion/models/la-protocola-v0.2.glb'
const modelBaseY = 0.02
const normalizedModelHeight = 3

type LaProtocolaGLTF = {
  scene: THREE.Group
}

type LaProtocola3DModelProps = {
  reducedMotion: boolean
  vertical: Vertical
  visualState: CompanionVisualState
}

export function LaProtocola3DModel({
  reducedMotion,
  vertical,
  visualState,
}: LaProtocola3DModelProps) {
  const modelGroupRef = useRef<THREE.Group>(null)
  const gltf = useGLTF(modelPath, false, false) as LaProtocolaGLTF
  const isExpressive = visualState === 'expressive'
  const isDestination = vertical === 'Movement & Recovery'
  const { scene, scale } = useMemo(() => {
    const clonedScene = gltf.scene.clone()
    const bounds = new THREE.Box3().setFromObject(clonedScene)
    const center = bounds.getCenter(new THREE.Vector3())
    const size = bounds.getSize(new THREE.Vector3())
    const largestDimension = Math.max(size.x, size.y, size.z) || 1

    clonedScene.position.set(-center.x, -center.y, -center.z)

    return {
      scale: normalizedModelHeight / largestDimension,
      scene: clonedScene,
    }
  }, [gltf.scene])

  useEffect(() => {
    scene.traverse((object: THREE.Object3D) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = false
        object.receiveShadow = false

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material]

        for (const material of materials) {
          if (
            material instanceof THREE.MeshStandardMaterial ||
            material instanceof THREE.MeshPhysicalMaterial
          ) {
            material.side = THREE.DoubleSide
            material.envMapIntensity = isExpressive ? 0.95 : 0.72
            material.emissiveIntensity = isExpressive ? 1.25 : 0.9
            material.needsUpdate = true
          }
        }
      }
    })
  }, [isExpressive, scene])

  useFrame(({ clock }) => {
    const group = modelGroupRef.current

    if (!group) {
      return
    }

    const targetScale = scale * (isExpressive ? 1.08 : 0.98)
    group.scale.setScalar(targetScale)

    if (reducedMotion) {
      group.position.y = modelBaseY + (isExpressive ? 0.05 : 0)
      group.rotation.set(
        isExpressive ? -0.08 : -0.04,
        isDestination ? 0.18 : -0.12,
        isExpressive ? 0.04 : 0,
      )
      return
    }

    const elapsed = clock.getElapsedTime()
    const floatStrength = isExpressive ? 0.075 : 0.045
    const driftStrength = isExpressive ? 0.1 : 0.055

    group.position.y = modelBaseY + Math.sin(elapsed * 0.62) * floatStrength
    group.rotation.x = -0.07 + Math.sin(elapsed * 0.34) * 0.025
    group.rotation.y =
      (isDestination ? 0.16 : -0.12) + Math.sin(elapsed * 0.28) * driftStrength
    group.rotation.z = Math.sin(elapsed * 0.22) * 0.025
  })

  return (
    <group dispose={null} ref={modelGroupRef} position={[0, modelBaseY, 0]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(modelPath, false, false)
