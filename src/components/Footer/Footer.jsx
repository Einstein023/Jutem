import "./footer.css"
import Button from "../Button"
import { isPosthogConfigured, OPEN_PRIVACY_SETTINGS_EVENT } from "../../utils/posthog"

const pages = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "FAQs", href: "/#faq" },
]

const services = [
    "Building Construction",
    "Interior Finishing",
    "Maintenance & Renovation",
    "General Civil Works",
]

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="foot">
            <div className="foot-background" aria-hidden="true">
                <img data-about-transition-image src="/jutemglobal_38d71cbf_3.jpg" alt="" />
            </div>
            <div className="foot-inner">
                <div className="foot-top">
                    <div className="foot-intro">
                        <p className="foot-statement">
                            Solid foundations.<br />Straightforward service.
                        </p>
                    </div>

                    <div className="foot-columns">
                        <nav aria-label="Explore">
                            <h2>Explore</h2>
                            <ul>
                                {pages.map((page) => (
                                    <li key={page.label}><a href={page.href}>{page.label}</a></li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <h2>Our services</h2>
                            <ul>
                                {services.map((service) => <li key={service}>{service}</li>)}
                            </ul>
                        </div>

                        <div className="foot-contact">
                            <h2>Get in touch</h2>
                            <p>Have a project in mind? Let's discuss the next steps.</p>
                            <Button href="/contact" />
                        </div>
                    </div>
                </div>

                <div className="foot-mark-row">
                    <a className="foot-mark" href="/" aria-label="Jutem home">
                        <img src="/68.svg" alt="" width="2492" height="471" />
                    </a>
                </div>

                <div className="foot-bottom">
                    <p>© {year} Jutem Global Resources. All rights reserved.</p>
                    <a className="foot-top-link" href="#top" onClick={(event) => {
                        event.preventDefault()
                        window.scrollTo({
                            top: 0,
                            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                        })
                    }}>
                        Back to top
                    </a>
                    {isPosthogConfigured() && (
                        <button
                            className="foot-privacy-button"
                            type="button"
                            onClick={() => window.dispatchEvent(new Event(OPEN_PRIVACY_SETTINGS_EVENT))}
                        >
                            Privacy settings
                        </button>
                    )}
                </div>
            </div>
        </footer>
    )
}
