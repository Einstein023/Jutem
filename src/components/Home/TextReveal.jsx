import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import "./TextReveal.css"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function TextReveal({ children }) {
  const wrapRef = useRef(null)
  const textRef = useRef(null)
  const splitRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion || !textRef.current || !wrapRef.current) return undefined

    let context
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled || !textRef.current || !wrapRef.current) return

      context = gsap.context(() => {
        splitRef.current = SplitText.create(textRef.current, {
          type: "lines,words",
          linesClass: "jutem-reveal__line",
          wordsClass: "jutem-reveal__word",
        })

        const targets = splitRef.current.words
        gsap.set(textRef.current, { autoAlpha: 1 })
        gsap.set(targets, { willChange: "transform" })
        gsap.fromTo(
          targets,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.7,
            stagger: 0.035,
            ease: "power3.out",
            force3D: true,
            onComplete: () => gsap.set(targets, { clearProps: "willChange" }),
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 78%",
              once: true,
            },
          }
        )
      }, wrapRef)

      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      context?.revert()
      splitRef.current?.revert()
    }
  }, [])

  return (
    <div ref={wrapRef} className="jutem-reveal">
      <p ref={textRef} className="jutem-reveal__text">
        {children}
      </p>
    </div>
  )
}
