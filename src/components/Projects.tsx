import { useInView } from '../hooks/useInView'

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
)

const projects = [
  {
    num: '01',
    title: 'CrisisAssist',
    description:
      'A web-based Disaster Recovery and Crisis Management System. Designed to coordinate emergency response, track resource allocation, and provide real-time crisis monitoring for affected regions.',
    tags: ['HTML', 'CSS', 'Web App', 'Crisis Management'],
    github: 'https://github.com/K-arimaaa/CrisisAssist-Disaster-Recovery-Crisis-management-System-DBMS-Project-',
    featured: true,
    accent: false,
  },
  {
    num: '02',
    title: 'CPU Scheduling Simulator',
    description:
      'A modern, responsive CPU Scheduling Simulator visualizing algorithms including FCFS, SJF, and Round Robin with real-time Gantt chart generation and process statistics.',
    tags: ['Web', 'Algorithms', 'Simulation', 'Responsive UI'],
    github: 'https://github.com/K-arimaaa/OSProject_CPUScheduling',
    featured: true,
    accent: false,
  },
  {
    num: '03',
    title: 'Audio Noise Reduction',
    description:
      'Audio noise reduction using an IIR Butterworth Low-Pass Filter implemented in MatLab. Demonstrates signal processing fundamentals, filter design, and frequency analysis.',
    tags: ['MatLab', 'Signal Processing', 'IIR Filter', 'DSP'],
    github: 'https://github.com/K-arimaaa/DSP_Project-IIR-Filter-Design-',
    featured: false,
    accent: true,
  },
]

export default function Projects() {
  const { ref, inView } = useInView()

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(32px)',
          }}
        >
          <div className="flex items-center gap-4 mb-14">
            <span className="font-mono text-primary text-xs tracking-widest">04.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">Projects</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <div
                key={project.num}
                className="group relative flex flex-col p-6 rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1.5 cursor-default"
                style={{
                  borderColor: project.featured
                    ? 'color-mix(in srgb, var(--primary) 35%, transparent)'
                    : 'var(--border)',
                  boxShadow: project.featured
                    ? '0 2px 28px color-mix(in srgb, var(--primary) 18%, transparent)'
                    : undefined,
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms, border-color 0.3s, box-shadow 0.3s, translate 0.3s`,
                }}
              >
                {project.featured && (
                  <div className="absolute top-5 right-5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      featured
                    </span>
                  </div>
                )}

                {/* Number */}
                <div
                  className="font-display font-black text-6xl leading-none mb-4 transition-all duration-300"
                  style={{
                    color: project.featured
                      ? 'color-mix(in srgb, var(--primary) 28%, transparent)'
                      : 'var(--border)',
                    textShadow: project.featured
                      ? '0 0 32px color-mix(in srgb, var(--primary) 40%, transparent)'
                      : 'none',
                  }}
                >
                  {project.num}
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2.5 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed flex-1 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        project.accent
                          ? 'bg-accent/8 text-accent'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                  >
                    <GitHubIcon />
                    View on GitHub
                    <ArrowIcon />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://github.com/K-arimaaa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <GitHubIcon />
              See more on GitHub
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
