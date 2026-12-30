import { useState, useEffect } from "react"
import karimaPic from "../imports/Karimun_Nahar_Karima.jpg"

const cvUrl = `${import.meta.env.BASE_URL}documents/karimun-nahar-karima-cv.pdf`

const roles = [
  "Frontend AI Intern",
  "Content Writer",
  "ICE Undergraduate at BUP",
]

function useTyping(texts: string[], speed = 75, pause = 2000) {
  const [textIdx, setTextIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIdx]

    if (deleting && charIdx === 0) {
      setDeleting(false)
      setTextIdx((i) => (i + 1) % texts.length)
      return
    }

    let delay: number
    let action: () => void

    if (!deleting && charIdx < current.length) {
      delay = speed
      action = () => setCharIdx((c) => c + 1)
    } else if (!deleting) {
      delay = pause
      action = () => setDeleting(true)
    } else {
      delay = speed / 2
      action = () => setCharIdx((c) => c - 1)
    }

    const timer = window.setTimeout(action, delay)
    return () => window.clearTimeout(timer)
  }, [charIdx, deleting, textIdx, texts, speed, pause])

  return texts[textIdx].slice(0, charIdx)
}

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const ChevronDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

function FlipCard({ size = "lg" }: { size?: "sm" | "lg" }) {
  const [flipped, setFlipped] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let id: number | undefined
    const syncMotion = () => {
      window.clearInterval(id)
      if (preference.matches) setFlipped(false)
      else id = window.setInterval(() => setFlipped((f) => !f), 3000)
    }
    syncMotion()
    preference.addEventListener("change", syncMotion)
    return () => {
      window.clearInterval(id)
      preference.removeEventListener("change", syncMotion)
    }
  }, [])

  const isSmall = size === "sm"
  const height = isSmall ? 300 : 420

  return (
    <div style={{ perspective: "1200px" }}>
      <div
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.75s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          position: "relative",
          height,
        }}
      >
        {/* ── FRONT: code card ── */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            position: "absolute",
            inset: 0,
          }}
        >
          <div
            className="relative rounded-2xl border border-border bg-card overflow-hidden h-full"
            style={{
              boxShadow: "0 24px 80px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            <div className="flex items-center gap-1.5 px-5 py-3 bg-muted/60 border-b border-border shrink-0">
              <span className="w-3 h-3 rounded-full bg-primary/80" />
              <span className="w-3 h-3 rounded-full bg-accent/80" />
              <span className="w-3 h-3 rounded-full bg-hero-detail border border-border" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">karima.config.ts</span>
            </div>

            <div className={`${isSmall ? "p-4" : "p-6"} h-full overflow-hidden`}>
              <pre className={`font-mono ${isSmall ? "text-[11px]" : "text-[13px]"} leading-[1.9] overflow-hidden select-none`}>
                <code>
                  <span className="text-muted-foreground">// frontend engineer ✦ ai intern</span>
                  {"\n"}
                  <span className="text-accent-ink">const</span>
                  <span className="text-foreground"> karima </span>
                  <span className="text-muted-foreground">= </span>
                  <span className="text-foreground">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">role</span>
                  <span className="text-muted-foreground">: </span>
                  <span style={{ color: "var(--primary)" }}>"Frontend AI Intern"</span>
                  <span className="text-foreground">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">at</span>
                  <span className="text-muted-foreground">: </span>
                  <span style={{ color: "var(--primary)" }}>"FlyRank AI"</span>
                  <span className="text-foreground">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">stack</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-foreground">['</span>
                  <span style={{ color: "var(--primary)" }}>HTML</span>
                  <span className="text-foreground">', '</span>
                  <span style={{ color: "var(--primary)" }}>CSS</span>
                  <span className="text-foreground">', '</span>
                  <span style={{ color: "var(--primary)" }}>C++</span>
                  <span className="text-foreground">'],</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">available</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-accent-ink">true</span>
                  <span className="text-foreground">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">learning</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-foreground">['</span>
                  <span style={{ color: "var(--primary)" }}>React</span>
                  <span className="text-foreground">', '</span>
                  <span style={{ color: "var(--primary)" }}>AI/ML</span>
                  <span className="text-foreground">'],</span>
                  {"\n"}
                  {"  "}
                  <span className="text-primary">location</span>
                  <span className="text-muted-foreground">: </span>
                  <span style={{ color: "var(--primary)" }}>"Dhaka, BD"</span>
                  <span className="text-foreground">,</span>
                  {"\n"}
                  <span className="text-foreground">{"}"};</span>
                  {"\n\n"}
                  <span className="text-accent-ink">export default</span>
                  <span className="text-foreground"> karima</span>
                  <span className="text-muted-foreground">;</span>
                </code>
              </pre>
            </div>
          </div>

          {/* Floating chips */}
          <div
            className="absolute -top-3 -right-3 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono font-semibold shadow-xl"
            style={{ animation: "floatY 4s ease-in-out infinite" }}
          >
            @ FlyRank AI
          </div>
          <div
            className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-mono font-semibold shadow-xl"
            style={{ animation: "floatY 5.5s ease-in-out infinite reverse" }}
          >
            BUP · ICE 2023
          </div>
        </div>

        {/* ── BACK: photo ── */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            position: "absolute",
            inset: 0,
          }}
        >
          <div
            className="relative grid place-items-center rounded-2xl overflow-hidden border border-border bg-card h-full"
            style={{
              boxShadow: "0 24px 80px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {imageFailed ? (
              <span className="px-6 text-center font-display text-xl font-semibold text-primary">Karimun Nahar Karima</span>
            ) : (
              <img
                src={karimaPic}
                alt="Karimun Nahar Karima"
                onError={() => setImageFailed(true)}
                width={874}
                height={898}
                className="absolute inset-0 size-full object-cover object-center"
              />
            )}
          </div>

          {/* Floating chips on back */}
          <div
            className="absolute -top-3 -right-3 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono font-semibold shadow-xl"
            style={{ animation: "floatY 4s ease-in-out infinite" }}
          >
            @ FlyRank AI
          </div>
          <div
            className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-mono font-semibold shadow-xl"
            style={{ animation: "floatY 5.5s ease-in-out infinite reverse" }}
          >
            BUP · ICE 2023
          </div>
        </div>
      </div>

      {/* Flip indicator dots */}
      <div className="flex justify-center mt-5 gap-2">
        <span
          className="w-2 h-2 rounded-full transition-all duration-500"
          style={{ background: !flipped ? "var(--primary)" : "var(--border)" }}
        />
        <span
          className="w-2 h-2 rounded-full transition-all duration-500"
          style={{ background: flipped ? "var(--primary)" : "var(--border)" }}
        />
      </div>
    </div>
  )
}

function RibbonArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 760"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute right-0 bottom-0 h-[28%] w-[72%] opacity-25 transition-opacity duration-300 lg:top-0 lg:bottom-auto lg:h-full lg:w-[43%] lg:opacity-100 dark:opacity-40 dark:lg:opacity-90"
    >
      <path fill="var(--muted)" d="M620 0H374c-86 58-28 134-101 191-60 46-137 48-113 143 18 73 102 93 83 170-23 96-164 137-143 256h520Z" />
      <path fill="var(--hero-detail)" d="M620 0H445c-97 92-9 154-111 233-66 51-143 33-129 105 14 68 92 95 74 184-20 97-118 150-103 238h444Z" />
      <path fill="var(--primary)" className="dark:fill-card" d="M620 0H519c-97 92-34 176-132 255-62 50-153 40-130 110 18 54 77 103 67 181-11 87-83 137-69 214h365Z" />
      <path fill="var(--accent)" className="dark:fill-secondary" d="M620 296c-70 23-128 69-122 135 5 66 79 98 53 180-17 53-60 101-59 149h128Z" />
      <path d="M620 90C456 22 518 200 371 269c-60 28-154 47-123 122 25 58 107 114 63 219-22 52-55 94-66 150M620 638c-63-7-95-43-115-80-31-58-20-103 22-158 34-45 54-68 93-89" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <g fill="var(--accent)">
        <path className="dark:hidden" d="M551 156c2 20 6 24 26 26-20 2-24 6-26 26-2-20-6-24-26-26 20-2 24-6 26-26Z" />
        <path className="hidden dark:block" d="M575 191a34 34 0 1 1-39-49 29 29 0 0 0 39 49Z" />
        <path d="M379 595c2 14 5 17 19 19-14 2-17 5-19 19-2-14-5-17-19-19 14-2 17-5 19-19Z" />
        <circle cx="573" cy="231" r="4" />
        <circle cx="437" cy="675" r="5" />
      </g>
      <path fill="var(--primary)" className="dark:fill-accent" d="M578 654c1 12 4 15 16 16-12 1-15 4-16 16-1-12-4-15-16-16 12-1 15-4 16-16Z" />
    </svg>
  )
}

export default function Hero() {
  const typed = useTyping(roles)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary opacity-[0.16] dark:opacity-[0.15] transition-[background-color,opacity] duration-300"
          style={{
            maskImage: "radial-gradient(circle, black, transparent 70%)",
            animation: "orb1 14s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-20 -right-32 w-[420px] h-[420px] rounded-full bg-accent opacity-[0.15] dark:opacity-[0.12] transition-[background-color,opacity] duration-300"
          style={{
            maskImage: "radial-gradient(circle, black, transparent 70%)",
            animation: "orb2 18s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-hero-detail opacity-[0.30] dark:opacity-[0.08] transition-[background-color,opacity] duration-300"
          style={{
            maskImage: "radial-gradient(circle, black, transparent 70%)",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-45 dark:opacity-[0.05] pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />
      <RibbonArtwork />

      <div className="relative w-full max-w-6xl mx-auto px-6 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center">
        {/* Left content */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-secondary text-secondary-foreground text-xs font-mono mb-7"
            style={{
              animation: "fadeInUp 0.5s ease both",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary"
              style={{ animation: "blink 1.6s ease-in-out infinite" }}
            />
            Available for opportunities
          </div>

          <h1
            className="font-display font-black leading-[0.92] tracking-tight text-foreground mb-5"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
              animation: "fadeInUp 0.6s ease 0.1s both",
            }}
          >
            Karimun
            <br />
            <span className="text-primary">Nahar</span>
            <br />
            Karima
          </h1>

          <div
            className="flex items-center gap-2.5 font-mono text-base mb-6 h-7"
            style={{ animation: "fadeInUp 0.6s ease 0.2s both" }}
          >
            <span className="text-accent-ink font-semibold">&gt;</span>
            <span className="text-foreground motion-reduce:hidden">{typed}</span>
            <span className="hidden text-foreground motion-reduce:inline">{roles[0]}</span>
            <span
              className="w-[2px] h-5 bg-primary inline-block motion-reduce:hidden"
              style={{ animation: "blink 1s ease-in-out infinite" }}
            />
          </div>

          {/* Mobile flip card — shown between typing and bio on small screens */}
          <div
            className="lg:hidden my-8 mx-auto"
            style={{ maxWidth: 320, animation: "fadeInUp 0.65s ease 0.25s both" }}
          >
            <FlipCard size="sm" />
          </div>

          <p
            className="text-muted-foreground text-[15px] leading-relaxed max-w-[520px] mb-9"
            style={{ animation: "fadeInUp 0.6s ease 0.3s both" }}
          >
            ICE student at{" "}
            <a
              href="https://bup.edu.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-primary transition-colors underline underline-offset-2"
            >
              Bangladesh University of Professionals
            </a>{" "}
            building at the intersection of frontend engineering and AI.
            Currently interning at{" "}
            <span className="text-primary font-medium">FlyRank AI</span> and
            leading creative initiatives across BUP clubs.
          </p>

          <div
            className="flex flex-wrap gap-3 mb-9"
            style={{ animation: "fadeInUp 0.6s ease 0.4s both" }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/35 font-semibold text-sm transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:border-primary/60 hover:text-primary transition-all duration-200"
            >
              Get in Touch
            </a>
            <div className="inline-flex items-stretch rounded-xl border border-primary/40 bg-secondary text-secondary-foreground">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-l-xl px-4 text-sm font-semibold hover:bg-primary/10"
              >
                View CV
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
              <a
                href={cvUrl}
                download="Karimun_Nahar_Karima_CV.pdf"
                aria-label="Download CV (PDF)"
                title="Download CV (PDF)"
                className="grid min-h-11 min-w-11 place-items-center rounded-r-xl border-l border-primary/30 hover:bg-primary/10"
              >
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className="flex items-center gap-5"
            style={{ animation: "fadeInUp 0.6s ease 0.5s both" }}
          >
            <a
              href="https://github.com/K-arimaaa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/karimun-nahar-karima-499b4232b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <LinkedInIcon />
            </a>
            <a
              href="mailto:karimunnaharkarima200684@gmail.com"
              aria-label="Email"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <MailIcon />
            </a>
            <div className="h-4 w-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground">
              Dhaka, Bangladesh
            </span>
          </div>
        </div>

        {/* Desktop flip card — right column */}
        <div
          className="hidden lg:block relative"
          style={{ animation: "fadeInUp 0.7s ease 0.25s both" }}
        >
          <FlipCard size="lg" />
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-200"
        style={{ animation: "floatY 2.5s ease-in-out infinite" }}
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">scroll</span>
        <ChevronDown />
      </a>
    </section>
  )
}
