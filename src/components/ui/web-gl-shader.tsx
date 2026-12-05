"use client"

import { useEffect, useRef, type RefObject } from "react"
import * as THREE from "three"

interface WebGLShaderProps {
  className?: string
  sectionRef: RefObject<HTMLElement | null>
}

export function WebGLShader({ className = "fixed top-0 left-0 w-full h-full block", sectionRef }: WebGLShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return

    const refs: {
      scene: THREE.Scene | null
      camera: THREE.OrthographicCamera | null
      renderer: THREE.WebGLRenderer | null
      mesh: THREE.Mesh | null
      uniforms: { [key: string]: THREE.IUniform } | null
      animationId: number | null
    } = {
      scene: null,
      camera: null,
      renderer: null,
      mesh: null,
      uniforms: null,
      animationId: null,
    }

    const vertexShader = `
      attribute vec3 position;
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `

    const fragmentShader = `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      uniform float xScale;
      uniform float yScale;
      uniform float distortion;

      void main() {
        vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);

        float d = length(p) * distortion;

        float rx = p.x * (1.0 + d);
        float gx = p.x;
        float bx = p.x * (1.0 - d);

        float r = 0.06 / abs(p.y + sin((rx + time) * xScale) * yScale);
        float g = 0.06 / abs(p.y + sin((gx + time) * xScale) * yScale);
        float b = 0.06 / abs(p.y + sin((bx + time) * xScale) * yScale);

        gl_FragColor = vec4(r, g, b, 1.0);
      }
    `

    const initScene = () => {
      refs.scene = new THREE.Scene()
      refs.renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "low-power" })
      refs.renderer.setClearColor(new THREE.Color(0x000000))

      refs.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, -1)

      refs.uniforms = {
        resolution: { value: new THREE.Vector2() },
        time: { value: 0.0 },
        xScale: { value: 1.0 },
        yScale: { value: 0.5 },
        distortion: { value: 0.05 },
      }

      const position = [
        -1.0, -1.0, 0.0,
        1.0, -1.0, 0.0,
        -1.0, 1.0, 0.0,
        1.0, -1.0, 0.0,
        -1.0, 1.0, 0.0,
        1.0, 1.0, 0.0,
      ]

      const positions = new THREE.BufferAttribute(new Float32Array(position), 3)
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute("position", positions)

      const material = new THREE.RawShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: refs.uniforms,
        side: THREE.DoubleSide,
      })

      refs.mesh = new THREE.Mesh(geometry, material)
      refs.scene.add(refs.mesh)
    }

    // Render at reduced resolution and frame rate: the glow lines are soft, so
    // half-res upscaled by CSS looks the same and costs a quarter of the pixels.
    const RENDER_SCALE = 0.5
    const FRAME_INTERVAL = 1000 / 30
    const TIME_PER_SECOND = 0.6 // matches the original 0.01 per frame at 60 fps
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let lastFrame = 0
    let isVisible = false

    const render = () => {
      if (refs.renderer && refs.scene && refs.camera) {
        refs.renderer.render(refs.scene, refs.camera)
      }
    }

    const animate = (now: number) => {
      refs.animationId = requestAnimationFrame(animate)
      // Small tolerance so a 60 Hz display renders every second frame, not every third
      if (now - lastFrame < FRAME_INTERVAL - 4) return
      const elapsed = lastFrame ? Math.min(now - lastFrame, 100) : 0
      lastFrame = now
      if (refs.uniforms) refs.uniforms.time.value += (elapsed / 1000) * TIME_PER_SECOND
      render()
    }

    const handleResize = () => {
      if (!refs.renderer || !refs.uniforms) return
      const width = window.innerWidth
      const height = window.innerHeight
      if (canvas.width !== Math.floor(width * RENDER_SCALE) || canvas.height !== Math.floor(height * RENDER_SCALE)) {
        refs.renderer.setDrawingBufferSize(width, height, RENDER_SCALE)
      }
      refs.uniforms.resolution.value.set(canvas.width, canvas.height)
      if (reduceMotion.matches) render()
    }

    const stop = () => {
      if (refs.animationId !== null) cancelAnimationFrame(refs.animationId)
      refs.animationId = null
      lastFrame = 0
      window.removeEventListener("resize", handleResize)
    }

    const start = () => {
      if (refs.animationId !== null) return
      if (!refs.renderer) initScene()
      handleResize()
      window.addEventListener("resize", handleResize)
      if (reduceMotion.matches) {
        render()
        return
      }
      refs.animationId = requestAnimationFrame(animate)
    }

    const sync = () => {
      stop()
      if (isVisible && !document.hidden) start()
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      sync()
    })
    observer.observe(section)
    document.addEventListener("visibilitychange", sync)
    reduceMotion.addEventListener("change", sync)

    return () => {
      observer.disconnect()
      observer.takeRecords()
      document.removeEventListener("visibilitychange", sync)
      reduceMotion.removeEventListener("change", sync)
      stop()
      if (refs.mesh) {
        refs.scene?.remove(refs.mesh)
        refs.mesh.geometry.dispose()
        if (refs.mesh.material instanceof THREE.Material) {
          refs.mesh.material.dispose()
        }
      }
      refs.renderer?.dispose()
    }
  }, [sectionRef])

  return (
    <canvas
      ref={canvasRef}
      className={className}
    />
  )
}
