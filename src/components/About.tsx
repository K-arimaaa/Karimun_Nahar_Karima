import { useInView } from "../hooks/useInView"
import { projects } from "../data/projects"

const MapPinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const BriefcaseIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)

const GraduationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
)

const highlights = [
  "C / C++",
  "HTML & CSS",
  "MySQL",
  "MatLab",
  "Content Writing",
  "Team Leadership",
  "Technical Documentation",
  "Public Speaking",
]

const education = [
  {
    degree: "B.Sc. Information & Communication Engineering",
    institution: "Bangladesh University of Professionals",
    institutionHref: "https://bup.edu.bd/",
    period: "2023 – Present",
    detail: "Session 2022-2023",
    gpa: null,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Adamjee Cantonment College",
    institutionHref: "https://acc.edu.bd/",
    period: "2020 – 2021",
    detail: "Science",
    gpa: "5.00",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Shaheed Bir Uttam Lt. Anwar Girls' College",
    institutionHref: null,
    period: "2020",
    detail: "Science",
    gpa: "5.00",
  },
]

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(32px)",
          }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-14">
            <span className="font-mono text-primary text-xs tracking-widest">01.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">About Me</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Bio + quick info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start mb-16">
            {/* Bio */}
            <div className="space-y-5">
              <p className="text-muted-foreground text-[15px] leading-relaxed">
                I'm an{" "}
                <span className="text-foreground font-semibold">
                  Information &amp; Communication Engineering
                </span>{" "}
                student at{" "}
                <a
                  href="https://bup.edu.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline underline-offset-2"
                >
                  Bangladesh University of Professionals
                </a>{" "}
                — building at the intersection of frontend engineering and
                artificial intelligence.
              </p>
              <p className="text-muted-foreground text-[15px] leading-relaxed">
                Currently working as a{" "}
                <span className="text-primary font-semibold">
                  Frontend AI Intern at FlyRank AI
                </span>{" "}
                (June 2026–present), contributing to AI-assisted web products.
                Outside of work, I lead content and creative operations across
                three BUP clubs — from writing strategy at the{" "}
                <a
                  href="https://www.facebook.com/share/1FTEHmPRYd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink font-semibold hover:underline underline-offset-2"
                >
                  Robotics Club
                </a>{" "}
                to design direction at IEEE WIE.
              </p>
              <p className="text-muted-foreground text-[15px] leading-relaxed">
                Detail-oriented and self-driven, I believe{" "}
                <span className="text-accent-ink font-semibold">
                  good engineering is inseparable from clear communication
                </span>
                .
              </p>

              <div className="flex flex-wrap gap-2 pt-3">
                {highlights.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-mono border border-border bg-muted text-muted-foreground hover:border-primary/50 hover:text-primary cursor-default transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick info + stats */}
            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors duration-300">
                <div className="mt-0.5 text-primary shrink-0"><MapPinIcon /></div>
                <div>
                  <div className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Location</div>
                  <div className="text-sm text-foreground font-medium leading-snug">Mirpur-Pallabi, Dhaka, Bangladesh</div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors duration-300">
                <div className="mt-0.5 text-primary shrink-0"><BriefcaseIcon /></div>
                <div>
                  <div className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">Current Role</div>
                  <div className="text-sm text-foreground font-medium leading-snug">Frontend AI Intern @ FlyRank AI · June 2026–present</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  { value: "5.00", label: "HSC GPA" },
                  { value: "5+", label: "Club Roles" },
                  { value: projects.length, label: "Projects" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-card p-4 text-center hover:border-primary/30 transition-colors"
                  >
                    <div className="font-display font-black text-3xl text-primary leading-none">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground mt-1.5 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Education sub-section ── */}
          <div>
            <div className="flex items-center gap-3 mb-7">
              <div
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary text-secondary-foreground"
              >
                <GraduationIcon />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">Education</h3>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-border bg-card hover:border-accent/40 hover:shadow-md transition-all duration-300 group flex flex-col"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms, background-color 0.28s ease, border-color 0.3s, box-shadow 0.3s`,
                    borderTopWidth: 3,
                    borderTopColor: i === 0 ? "var(--primary)" : "var(--accent)",
                  }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-display font-semibold text-[14px] text-foreground leading-snug flex-1">
                      {edu.degree}
                    </h4>
                    <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                      <span className="font-mono text-[11px] text-muted-foreground whitespace-nowrap">{edu.period}</span>
                      {edu.gpa && (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          GPA {edu.gpa}
                        </span>
                      )}
                    </div>
                  </div>
                  {edu.institutionHref ? (
                    <a
                      href={edu.institutionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-accent-ink hover:underline underline-offset-2 mt-auto"
                    >
                      {edu.institution}
                    </a>
                  ) : (
                    <p className="font-mono text-sm text-accent-ink mt-auto">{edu.institution}</p>
                  )}
                  <p className="text-muted-foreground text-xs mt-1">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
