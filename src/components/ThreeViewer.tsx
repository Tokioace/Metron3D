'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ThreeViewer({ modelUrl }: { modelUrl: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const width = mountRef.current.clientWidth
    const height = 400
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.set(0, 0, 100)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    mountRef.current.appendChild(renderer.domElement)

    const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1)
    scene.add(light)

    // Load STL/3MF model depending on extension
    let model: THREE.Object3D | null = null
    ;(async () => {
      try {
        if (modelUrl.toLowerCase().endsWith('.stl')) {
          const { STLLoader } = await import('three/examples/jsm/loaders/STLLoader.js')
          const loader = new STLLoader()
          const geometry = await loader.loadAsync(modelUrl)
          geometry.computeBoundingBox()
          const material = new THREE.MeshStandardMaterial({ color: 0x0077ff })
          const mesh = new THREE.Mesh(geometry, material)
          model = mesh
          scene.add(mesh)
          // Center and scale to fit
          const bbox = geometry.boundingBox!
          const size = new THREE.Vector3()
          bbox.getSize(size)
          const maxDim = Math.max(size.x, size.y, size.z)
          const scale = 60 / (maxDim || 1)
          mesh.scale.setScalar(scale)
          const center = new THREE.Vector3()
          bbox.getCenter(center)
          mesh.position.sub(center.multiplyScalar(scale))
        } else if (modelUrl.toLowerCase().endsWith('.3mf')) {
          const { ThreeMFLoader } = await import('three/examples/jsm/loaders/3MFLoader.js')
          const loader = new ThreeMFLoader()
          const object = await loader.loadAsync(modelUrl)
          model = object
          scene.add(object)
          // Auto frame
          const box = new THREE.Box3().setFromObject(object)
          const size = new THREE.Vector3()
          box.getSize(size)
          const maxDim = Math.max(size.x, size.y, size.z)
          const scale = 60 / (maxDim || 1)
          object.scale.setScalar(scale)
          const center = new THREE.Vector3()
          box.getCenter(center)
          object.position.sub(center.multiplyScalar(scale))
        } else {
          // Fallback placeholder cube
          const geometry = new THREE.BoxGeometry(20, 20, 20)
          const material = new THREE.MeshStandardMaterial({ color: 0x0077ff })
          const mesh = new THREE.Mesh(geometry, material)
          model = mesh
          scene.add(mesh)
        }
      } catch {}
    })()

    const animate = () => {
      if (model) {
        model.rotation.y += 0.01
      }
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      renderer.dispose()
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
    }
  }, [modelUrl])

  return <div ref={mountRef} className="w-full" />
}

