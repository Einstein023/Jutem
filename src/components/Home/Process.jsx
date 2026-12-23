import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import "./process.css"

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    title: "Tell us what you need",
    description:
      "We discuss your goals, budget, site and priorities to understand the right scope.",
  },
  {
    title: "Plan the work",
    description:
      "We develop a clear scope, agree on materials and timing, and provide a project quotation.",
  },
  {
    title: "Build with clear updates",
    description:
      "Our team coordinates the work on site, with quality checks and progress updates as the project moves forward.",
  },
  {
    title: "Review and hand over",
    description:
      "We inspect the completed work together, address agreed final items, and hand over the project.",
  },
]

export default function Process() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!section || prefersReducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray(".process-step", section).forEach((step, index) => {
        gsap.fromTo(
          step,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            delay: index * 0.12,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: step,
              start: "top 84%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        )
      })
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section
      className="process"
      id="process"
      aria-labelledby="process-title"
      ref={sectionRef}
    >
      <div className="process__inner">
        <header className="process__header">
          <h2 id="process-title">How it works</h2>
        </header>

        <ol className="process__steps">
          {steps.map((step, index) => {
            const number = String(index + 1).padStart(2, "0")

            return (
              <li className="process-step" key={step.title}>
                <div className="process-step__number-panel">
                  <span className="process-step__number" aria-hidden="true">
                    {number}
                  </span>
                </div>
                <div className="process-step__content">
                  <div className="process-step__copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}