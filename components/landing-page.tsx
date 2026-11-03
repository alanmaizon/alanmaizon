"use client"

import { ArrowUpRight, Github, Linkedin, Menu, X } from "lucide-react"
import { useState } from "react"

const projects = [
  {
    number: "01",
    title: "Powerscourt Explorer",
    description:
      "An interactive first-person reconstruction of Powerscourt House, built to make a historic place explorable in the browser.",
    tags: ["3D", "Web experience"],
    href: "https://github.com/alanmaizon/powerscourt-explorer",
    accent: "coral",
  },
  {
    number: "02",
    title: "Rubikon",
    description:
      "A 4×4 Rubik's Cube audiovisual sequencer where rotation, rhythm, and sound become one interactive instrument.",
    tags: ["Three.js", "Tone.js"],
    href: "https://github.com/alanmaizon/rubik-on-bass",
    accent: "blue",
  },
  {
    number: "03",
    title: "Nebula",
    description:
      "A document-to-draft workspace that turns source material into cited sections, requirement coverage, and exportable artifacts.",
    tags: ["AI", "Product"],
    href: "https://github.com/alanmaizon/nebula",
    accent: "yellow",
  },
  {
    number: "04",
    title: "Milkywaytrack",
    description:
      "A focused 3D model display experiment for presenting form, scale, and movement without getting in the way of the object.",
    tags: ["3D", "Interface"],
    href: "https://github.com/alanmaizon/milkywaytrack",
    accent: "green",
  },
]

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="portfolio-page">
      <header className="portfolio-header">
        <a className="portfolio-wordmark" href="#" aria-label="Alan Maizon home">
          AM<span>.</span>
        </a>
        <nav className="portfolio-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="portfolio-nav-github" href="https://github.com/alanmaizon">
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
        </nav>
        <button
          className="portfolio-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        {menuOpen && (
          <nav className="portfolio-mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="https://github.com/alanmaizon" onClick={() => setMenuOpen(false)}>
              GitHub
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="portfolio-hero" aria-labelledby="hero-title">
          <p className="portfolio-eyebrow">Software developer · Dublin</p>
          <h1 id="hero-title">
            I make digital
            <br />
            <em>things worth exploring.</em>
          </h1>
          <div className="portfolio-hero-bottom">
            <p>
              I&apos;m Alan Maizon, a developer interested in the space where
              software, 3D, and thoughtful interfaces meet. Currently building
              at 3DCADSoft.
            </p>
            <a className="portfolio-text-link" href="#work">
              See selected work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="portfolio-section" id="work" aria-labelledby="work-title">
          <div className="portfolio-section-heading">
            <p className="portfolio-eyebrow">Selected work</p>
            <h2 id="work-title">A few things I&apos;ve made.</h2>
          </div>
          <div className="portfolio-projects">
            {projects.map((project) => (
              <a
                className={`portfolio-project portfolio-project-${project.accent}`}
                href={project.href}
                key={project.title}
              >
                <div className="portfolio-project-top">
                  <span>{project.number}</span>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
          <a className="portfolio-text-link portfolio-all-work" href="https://github.com/alanmaizon">
            Browse all projects on GitHub <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>

        <section className="portfolio-about" id="about" aria-labelledby="about-title">
          <p className="portfolio-eyebrow">A little context</p>
          <h2 id="about-title">
            Curious by default,
            <br />
            <em>careful by design.</em>
          </h2>
          <div className="portfolio-about-copy">
            <p>
              My work moves between 3D experiments, creative tools, and
              software that helps people make sense of complex things.
            </p>
            <p>
              This is a living index of the work I&apos;m comfortable sharing.
              For everything else, there&apos;s always a conversation.
            </p>
          </div>
        </section>

        <section className="portfolio-contact" id="contact" aria-labelledby="contact-title">
          <p className="portfolio-eyebrow">Have a good problem?</p>
          <h2 id="contact-title">
            Let&apos;s make
            <br />
            something <em>clear.</em>
          </h2>
          <div className="portfolio-contact-links">
            <a href="https://github.com/alanmaizon">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/alanmaizon/">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <span>© {new Date().getFullYear()} Alan Maizon</span>
        <span>Built with intent.</span>
      </footer>
    </div>
  )
}
