import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function AboutSectionTransitions() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

        const context = gsap.context(() => {
            gsap.utils.toArray("[data-about-transition-image]").forEach((image) => {
                const frame = image.parentElement
                const section = image.closest(".foot") || frame

                gsap.fromTo(
                    image,
                    { scale: 1.12, yPercent: -4 },
                    {
                        scale: 1,
                        yPercent: 4,
                        ease: "none",
                        scrollTrigger: {
                            trigger: section,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.6,
                            invalidateOnRefresh: true,
                        },
                    }
                )
            })
        })
        const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())

        return () => {
            cancelAnimationFrame(refreshFrame)
            context.revert()
        }
    }, [])

    return null
}
