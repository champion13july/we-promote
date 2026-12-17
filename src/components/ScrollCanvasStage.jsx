import { useEffect, useRef } from 'react'

const TOTAL_FRAMES = 90

export default function ScrollCanvasStage() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const images = new Array(TOTAL_FRAMES)
    let currentFrame = -1
    let rafId = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      if (currentFrame >= 0 && images[currentFrame]?.complete) {
        drawFrame(currentFrame)
      }
    }

    const drawFrame = (index) => {
      const img = images[index]
      if (!img || !img.complete || !img.naturalWidth) return

      const cw = canvas.width
      const ch = canvas.height
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const scale = Math.max(cw / iw, ch / ih)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (cw - dw) * 0.5
      const dy = (ch - dh) * 0.5

      ctx.drawImage(img, dx, dy, dw, dh)
    }

    const updateFromScroll = () => {
      rafId = null
      const scrollY = window.scrollY
      const heroHeight = window.innerHeight * 0.85
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight

      if (scrollY < heroHeight * 0.6) {
        canvas.style.opacity = '0'
        return
      }

      canvas.style.opacity = '0.82'
      const span = Math.max(1, maxScroll - heroHeight * 0.6)
      const progress = Math.min(1, Math.max(0, (scrollY - heroHeight * 0.6) / span))
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * (TOTAL_FRAMES - 1))
      )

      if (frameIndex !== currentFrame) {
        currentFrame = frameIndex
        drawFrame(frameIndex)
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll)
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    // Preload all 90 lightweight WebP frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.decoding = 'async'
      img.src = `/frames/frame_${String(i + 1).padStart(3, '0')}.webp`
      if (i === 0) {
        img.onload = () => updateFromScroll()
      }
      images[i] = img
    }

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="scroll-canvas-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="scroll-canvas" />
      <div className="scroll-canvas__scrim" />
    </div>
  )
}
