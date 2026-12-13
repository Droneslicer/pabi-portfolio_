
import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "Open Landscapes",
    category: "PHOTOGRAPHY",
    year: "2026",
    image: "/media/projects/project-landscape.jpg",
    className: "project-wide",
  },
  {
    number: "02",
    title: "Human Form",
    category: "PORTRAITURE",
    year: "2026",
    image: "/media/projects/project-portrait.jpg",
    className: "",
  },
  {
    number: "03",
    title: "After Hours",
    category: "FILM & EVENT",
    year: "2026",
    image: "/media/projects/project-event.jpg",
    className: "",
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a href="#top" className="wordmark">PABI®</a>

        <nav className="main-nav">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </nav>

        <span className="header-location">CAPE TOWN, ZA</span>
      </header>

      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="PABI cinematic opening film"
        >
          <source src="/media/hero/pabi-opening.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">INDEPENDENT PHOTOGRAPHER & FILMMAKER</p>
          <h1>Images that<br />stay with you.</h1>
          <a href="#work" className="hero-link">
            EXPLORE SELECTED WORK <span>↗</span>
          </a>
        </div>

        <span className="hero-index">01 — 04 / VISUAL JOURNAL</span>
        <span className="hero-scroll">SCROLL TO EXPLORE ↓</span>
      </section>

      <section id="work" className="work-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A SELECTION OF RECENT WORK</p>
            <h2>Selected work<span>®</span></h2>
          </div>
          <span className="section-count">2024 — 2026</span>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`project-card ${project.className}`}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-info">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>{project.year}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="films" className="films-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MOVING IMAGE / 001</p>
            <h2>Selected films<span>®</span></h2>
          </div>
          <span className="section-count">VIDEO ARCHIVE</span>
        </div>

        <article className="film-card">
          <div className="film-player">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="Watch GAOPI 03"
            >
              <source
                src="/media/projects/gaopi-03.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </video>
          </div>

          <div className="film-info">
            <div>
              <h3>GAOPI 03</h3>
              <p>FILM / VISUAL STORYTELLING</p>
            </div>
            <span>02 — FILM ARCHIVE</span>
          </div>
        </article>
      </section>

      <section id="about" className="about-section">
        <p className="eyebrow">BEHIND THE LENS</p>
        <h2>
          A visual practice built around people, places and perspective.
        </h2>
        <p className="about-description">
          Exploring the world through photography and moving images.
          An independent creative practice based in South Africa.
        </p>
      </section>

      <footer id="contact" className="site-footer">
        <div>
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let's create<br />something lasting.</h2>
        </div>

        <a href="mailto:hello@pabi.studio">GET IN TOUCH ↗</a>

        <div className="social-links">
          <p className="eyebrow">FIND ME ELSEWHERE</p>

          <a
            href="https://www.instagram.com/paballo_sebetle/"
            target="_blank"
            rel="noopener noreferrer"
          >
            INSTAGRAM <span>@PABALLO_SEBETLE ↗</span>
          </a>

          <a
            href="https://www.youtube.com/@droneslicer2610/featured"
            target="_blank"
            rel="noopener noreferrer"
          >
            YOUTUBE <span>@DRONESLICER2610 ↗</span>
          </a>
        </div>

        <div className="footer-bottom">
          <span>PABI® — 2026</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
