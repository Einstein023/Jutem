import "./NotFound.css"

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="not-found__content">
        <p className="not-found__code">404</p>
        <h1>We can’t find that page</h1>
        <p className="not-found__prompt">Explore the links</p>
        <nav className="not-found__links" aria-label="Site pages">
          <a className="not-found__link" href="/">Home</a>
          <a className="not-found__link" href="/about">
            About
          </a>
          <a className="not-found__link" href="/contact">
            Contact
          </a>
        </nav>
      </div>
    </main>
  )
}
