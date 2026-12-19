import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import "./About.css"
import TextReveal from "./TextReveal"

export default function About() {
  const sectionRef = useRef(null)
  const lowerRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      if (lowerRef.current && !prefersReducedMotion) {
        const lowerElements = lowerRef.current.querySelectorAll(
          ".jutem-about__tag, .jutem-about__lower-heading, .jutem-about__subcopy"
        )

        gsap.fromTo(
          lowerElements,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: lowerRef.current,
              start: "top 82%",
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="jutem-about" ref={sectionRef} aria-label="About Jutem Construction">
      <TextReveal>
        At Jutem, building should be clear, predictable, and dependable. We remove friction and guesswork
        to deliver <strong>enduring spaces</strong> from contract to completion.
      </TextReveal>

      <div className="jutem-about__lower" ref={lowerRef}>
        <div className="jutem-about__lower-grid">
          <div className="jutem-about__left-col">
            <span className="jutem-about__tag">Who We Are</span>
            <h2 className="jutem-about__lower-heading">Solid Foundations. Straightforward Service.</h2>
          </div>

          <div className="jutem-about__right-col">
            <p className="jutem-about__subcopy">
              Jutem is a full-service construction and civil works firm built on transparent timelines,
              rigorous engineering, and absolute accountability on every site. We bring skilled teams together
              to handle residential and commercial execution with zero guesswork from start to finish.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}