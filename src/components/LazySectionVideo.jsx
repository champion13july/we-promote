import { useEffect, useRef, useState } from 'react'

export default function LazySectionVideo({ src, sectionRef }) {
  const videoRef = useRef(null)
  const [shouldMount, setShouldMount] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (isMobile) {
      setShouldMount(false)
      return
    }
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true)
          const vid = videoRef.current
          if (vid) vid.play().catch(() => {})
        } else {
          const vid = videoRef.current
          if (vid) vid.pause()
          setShouldMount(false)
        }
      },
      { rootMargin: '600px 0px', threshold: 0.01 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionRef, isMobile])

  useEffect(() => {
    if (shouldMount && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [shouldMount])

  if (isMobile) return null

  return (
    <div className="section-video-bg" aria-hidden="true">
      {shouldMount && (
        <video
          ref={videoRef}
          className="section-video-bg__media"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}
      <div className="section-video-bg__scrim" />
    </div>
  )
}
