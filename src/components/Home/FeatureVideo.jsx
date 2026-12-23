import { useRef } from "react"
import "./FeatureVideo.css"

export default function FeatureVideo() {
  const frameRef = useRef(null)
  const videoRef = useRef(null)

  const startVideo = () => {
    const frame = frameRef.current
    const video = videoRef.current
    if (!frame || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    frame.classList.add("is-active")
    video.play().catch(() => {})
  }

  const stopVideo = () => {
    const frame = frameRef.current
    const video = videoRef.current
    if (!frame || !video) return

    frame.classList.remove("is-active")
    video.pause()
    video.currentTime = 0
  }

  return (
    <section className="feature-video" aria-label="Jutem project showcase">
      <div
        className="feature-video__frame"
        ref={frameRef}
        tabIndex="0"
        onMouseEnter={startVideo}
        onMouseLeave={stopVideo}
        onFocus={startVideo}
        onBlur={stopVideo}
      >
        <video
          ref={videoRef}
          src="/jutemglobal_ae48b132_2.mp4"
          className="feature-video__media"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Jutem construction project showcase"
        />
      </div>
    </section>
  )
}
