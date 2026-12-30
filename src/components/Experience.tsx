import { useInView } from '../hooks/useInView'

const experiences: {
  title: string
  org: string
  orgHref?: string
  period: string
  type: 'work' | 'leadership' | 'ambassador'
  description: string
  tags: string[]
}[] = [
  {
    title: 'Frontend AI Intern',
    org: 'FlyRank AI',
    period: 'June 2026 – Present',
    type: 'work' as const,
    description:
      'Contributing to AI-assisted frontend tools and web experiences. Working on building performant, accessible UI components and integrating AI capabilities into product workflows.',
    tags: ['Frontend', 'AI Integration', 'Web Development'],
  },
  {
    title: 'Vice President, Content Writing',
    org: 'BUP Robotics Club',
    orgHref: 'https://www.facebook.com/share/1FTEHmPRYd/',
    period: '2024 – Present',
    type: 'leadership' as const,
    description:
      'Led the content strategy and writing for all club communications, campaigns, and event materials — ensuring consistent voice and professional quality across channels.',
    tags: ['Content Strategy', 'Technical Writing', 'Leadership'],
  },
  {
    title: 'Joint Secretary, Decoration',
    org: 'BUP Infotech Club',
    orgHref: 'https://www.facebook.com/share/1CwMcQAPBw/',
    period: '2024 – Present',
    type: 'leadership' as const,
    description:
      'Directed visual design and decoration planning for club events. Coordinated cross-functional teams to execute cohesive event environments on schedule.',
    tags: ['Visual Design', 'Event Management', 'Coordination'],
  },
  {
    title: 'Design & Creativity Coordinator',
    org: 'IEEE BUP Student Branch — WIE Affinity Group',
    period: '2024 – Present',
    type: 'leadership' as const,
    description:
      'Coordinated design and creative direction for branch initiatives, outreach campaigns, and public-facing materials, elevating the visual identity of the student branch.',
    tags: ['Creative Direction', 'Design', 'IEEE'],
  },
  {
    title: 'Campus Ambassador',
    org: 'RoboFusion 1.0 · UFTB',
    period: '2026',
    type: 'ambassador' as const,
    description:
      'Represented BUP and promoted robotics event participation on campus, building enthusiasm and driving student engagement.',
    tags: ['Outreach', 'Representation', 'Promotion'],
  },
  {
    title: 'Campus Ambassador',
    org: 'National Mathematics Carnival 2026 · DUET',
    period: '2026',
    type: 'ambassador' as const,
    description:
      'Drove student outreach and registrations for the national event at DUET, representing BUP and coordinating on-campus promotion.',
    tags: ['Outreach', 'Event Promotion'],
  },
]

const typeStyle = {
  work: { dot: 'bg-primary border-primary', badge: 'bg-primary/10 text-primary border-primary/20', text: 'text-primary' },
  leadership: { dot: 'bg-accent border-accent', badge: 'bg-accent/10 text-accent-ink border-accent/20', text: 'text-accent-ink' },
  ambassador: { dot: 'bg-primary border-primary', badge: 'bg-primary/10 text-primary border-primary/20', text: 'text-primary' },
}

const typeLabel = {
  work: 'Work',
  leadership: 'Leadership',
  ambassador: 'Ambassador',
}

export default function Experience() {
  const { ref, inView } = useInView()

  return (
    <section id="experience" className="py-24 bg-background">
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
            <span className="font-mono text-primary text-xs tracking-widest">03.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">Experience</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-px bg-border hidden sm:block" />

            <div className="space-y-5">
              {experiences.map((exp, i) => {
                const style = typeStyle[exp.type]
                return (
                  <div
                    key={i}
                    className="relative flex gap-8 group"
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? 'translateX(0)' : 'translateX(-24px)',
                      transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
                    }}
                  >
                    {/* Timeline dot */}
                    <div className="hidden sm:flex items-start pt-5 relative z-10 shrink-0">
                      <div
                        className={`w-[30px] h-[30px] rounded-full border-2 flex items-center justify-center bg-background ${style.dot}`}
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-current opacity-70" />
                      </div>
                    </div>

                    {/* Card */}
                    <div className="flex-1 p-5 rounded-xl border border-border bg-card hover:border-primary/25 hover:shadow-lg transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-0.5">
                            <h3 className="font-display font-semibold text-[15px] text-foreground">{exp.title}</h3>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${style.badge}`}>
                              {typeLabel[exp.type]}
                            </span>
                          </div>
                          {exp.orgHref ? (
                            <a href={exp.orgHref} target="_blank" rel="noopener noreferrer" className={`font-mono text-sm ${style.text} hover:underline underline-offset-2`}>{exp.org}</a>
                          ) : (
                            <p className={`font-mono text-sm ${style.text}`}>{exp.org}</p>
                          )}
                        </div>
                        <span className="font-mono text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-[13px] text-muted-foreground leading-relaxed mb-3">{exp.description}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-muted text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
