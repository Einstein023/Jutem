import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import "./faq.css"

const faqs = [
    {
        question: "What types of projects does Jutem handle?",
        answer: "We deliver residential and commercial building construction, interior finishing, maintenance and renovation, and general civil works.",
    },
    {
        question: "Can Jutem manage a project from start to finish?",
        answer: "Yes. We coordinate planning, procurement, site execution, finishing, and final handover so you have one team overseeing the complete process.",
    },
    {
        question: "Do you offer renovation and maintenance for existing buildings?",
        answer: "Yes. Our team can assess an existing property, recommend practical improvements, and carry out maintenance or renovation work with minimal disruption.",
    },
    {
        question: "How do I get a quotation?",
        answer: "Send us details of your project through the enquiry page. We will review the scope and arrange the next conversation with the right team.",
    },
    {
        question: "How long will my project take?",
        answer: "The timeline depends on the scope, site conditions, approvals, and available materials. We provide an agreed schedule before work begins.",
    },
    {
        question: "Can you work within my budget?",
        answer: "We discuss priorities and requirements before pricing, then recommend an appropriate sequence of work and transparent options for your budget.",
    },
]

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0)

    const toggle = (index) => {
        setOpenIndex((current) => current === index ? -1 : index)
    }

    return (
        <section className="faq" id="faq" aria-labelledby="faq-title">
            <div className="faq-layout">
                <header className="faq-header">
                    <h2 id="faq-title">Project questions</h2>
                </header>

                <div className="faq-list">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index
                        const answerId = `faq-answer-${index}`

                        return (
                            <div className={`faq-item${isOpen ? " is-open" : ""}`} key={faq.question}>
                                <h3>
                                    <button
                                        type="button"
                                        className="faq-trigger"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        onClick={() => toggle(index)}
                                    >
                                        <span>{faq.question}</span>
                                        <span className="faq-icon" aria-hidden="true">
                                            {isOpen ? <Minus size={18} strokeWidth={1.8} /> : <Plus size={18} strokeWidth={1.8} />}
                                        </span>
                                    </button>
                                </h3>
                                <div className="faq-answer" id={answerId} aria-hidden={!isOpen}>
                                    <div>
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
