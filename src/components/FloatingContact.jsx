import { useEffect, useState } from "react"
import { Mail, MessageSquareText, Phone, X } from "lucide-react"
import posthog from "posthog-js"
import Button from "./Button"
import "./FloatingContact.css"

const EMAIL = "uhunomaof@gmail.com"
const PHONE = "0483 987 479"

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  return (
    <div className="floating-contact">
      <section
        className={`floating-contact__panel${isOpen ? " is-open" : ""}`}
        id="floating-contact-panel"
        aria-label="Contact Jutem"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="floating-contact__panel-heading">
          <h2>Let’s talk about your project</h2>
          <button
            className="floating-contact__close"
            type="button"
            aria-label="Close contact options"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p>Reach our team directly or send us your project details.</p>

        <a
          className="floating-contact__option"
          href={`tel:${PHONE.replace(/\s+/g, "")}`}
          onClick={() => posthog.capture("contact_link_clicked", { method: "phone", location: "floating_contact" })}
        >
          <Phone size={18} aria-hidden="true" />
          <span>{PHONE}</span>
        </a>
        <a
          className="floating-contact__option"
          href={`mailto:${EMAIL}`}
          onClick={() => posthog.capture("contact_link_clicked", { method: "email", location: "floating_contact" })}
        >
          <Mail size={18} aria-hidden="true" />
          <span>{EMAIL}</span>
        </a>
        <div className="floating-contact__action">
          <Button href="/contact" location="floating_contact" />
        </div>
      </section>

      <button
        className={`floating-contact__toggle${isOpen ? " is-open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
        aria-controls="floating-contact-panel"
        onClick={() => {
          posthog.capture("floating_contact_toggled", { action: isOpen ? "close" : "open" })
          setIsOpen((open) => !open)
        }}
      >
        {isOpen
          ? <X size={26} strokeWidth={2} aria-hidden="true" />
          : <MessageSquareText size={28} strokeWidth={1.8} aria-hidden="true" />}
      </button>
    </div>
  )
}
