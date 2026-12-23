import { useEffect, useRef } from "react"
import gsap from "gsap"
import "./ElasticDivider.css"

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function ElasticDivider({ color = "var(--color-primary-700)" }) {
  const containerRef = useRef(null)
  const svgRef = useRef(null)
  const pathRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const svg = svgRef.current
    const path = pathRef.current
    if (!container || !svg || !path) return undefined

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const bend = { x: 0, y: 0 }
    let width = 0
    let midY = 0
    let previousPointer = null
    let touchStartX = null
    let touchFlicked = false
    let liveTimeline = null

    const draw = () => {
      path.setAttribute(
        "d",
        `M0,${midY} Q${bend.x.toFixed(2)},${(midY + bend.y * 2).toFixed(2)} ${width},${midY}`
      )
    }

    const measure = () => {
      width = container.clientWidth
      midY = Math.round(container.clientHeight / 2)
      svg.setAttribute("viewBox", `0 0 ${width} ${container.clientHeight}`)
      bend.x = width / 2
      draw()
    }

    const flick = (x, speed, direction) => {
      if (prefersReducedMotion || !width) return

      const amplitude = clamp(speed * 0.014, 3, 24) * direction
      if (liveTimeline) liveTimeline.kill()

      liveTimeline = gsap.timeline({ onUpdate: draw })
        .to(bend, {
          x: clamp(x, width * 0.12, width * 0.88),
          y: amplitude,
          duration: 0.09,
          ease: "sine.out",
        })
        .to(bend, {
          y: 0,
          duration: 1.8,
          ease: "elastic.out(1, 0.32)",
        })
    }

    const onPointerDown = (event) => {
      if (event.pointerType !== "touch") return
      const rect = container.getBoundingClientRect()
      touchStartX = event.clientX - rect.left
      touchFlicked = false
    }

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect()
      const current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        time: event.timeStamp / 1000,
      }

      if (previousPointer) {
        const elapsed = Math.max(current.time - previousPointer.time, 0.004)
        const speed =
          Math.hypot(current.x - previousPointer.x, current.y - previousPointer.y) /
          elapsed
        const crossedLine =
          (previousPointer.y - midY) * (current.y - midY) < 0

        if (event.pointerType !== "touch" && crossedLine) {
          flick(current.x, speed, current.y > previousPointer.y ? 1 : -1)
        } else if (
          event.pointerType === "touch" &&
          !touchFlicked &&
          touchStartX !== null &&
          Math.abs(current.y - midY) < 26 &&
          Math.abs(current.x - touchStartX) > 14
        ) {
          touchFlicked = true
          flick(current.x, speed, current.y > midY ? -1 : 1)
        }
      }

      previousPointer = current
    }

    const resetPointer = () => {
      previousPointer = null
      touchStartX = null
    }

    path.setAttribute("stroke", color)
    path.setAttribute("stroke-width", "2")
    measure()

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(container)

    if (!prefersReducedMotion) {
      container.addEventListener("pointerdown", onPointerDown)
      container.addEventListener("pointermove", onPointerMove)
      container.addEventListener("pointerleave", resetPointer)
      container.addEventListener("pointerup", resetPointer)
      container.addEventListener("pointercancel", resetPointer)
    }

    return () => {
      resizeObserver.disconnect()
      container.removeEventListener("pointerdown", onPointerDown)
      container.removeEventListener("pointermove", onPointerMove)
      container.removeEventListener("pointerleave", resetPointer)
      container.removeEventListener("pointerup", resetPointer)
      container.removeEventListener("pointercancel", resetPointer)
      liveTimeline?.kill()
    }
  }, [color])

  return (
    <div
      ref={containerRef}
      className="elastic-divider"
      aria-hidden="true"
    >
      <svg ref={svgRef} className="elastic-divider__svg" focusable="false">
        <path
          ref={pathRef}
          className="elastic-divider__path"
          fill="none"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
