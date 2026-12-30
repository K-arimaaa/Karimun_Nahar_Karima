import { useInView } from '../hooks/useInView'

const skillGroups = [
  {
    category: 'Programming',
    icon: '{ }',
    isPrimary: true,
    skills: ['C', 'C++', 'HTML', 'CSS', 'Basic Java', 'MySQL'],
  },
  {
    category: 'Frontend & Web',
    icon: '</>',
    isPrimary: false,
    skills: ['Responsive Design', 'UI Layout', 'Web Standards', 'Technical Documentation'],
  },
  {
    category: 'Tools & Platforms',
    icon: '⚙',
    isPrimary: true,
    skills: ['MatLab', 'Microsoft Word', 'PowerPoint', 'GitHub'],
  },
  {
    category: 'Soft Skills',
    icon: '◈',
    isPrimary: false,
    skills: ['Content Writing', 'Public Speaking', 'Team Leadership', 'Event Management'],
  },
]

const langs = [
  { name: 'Bangla', level: 'Native', pct: 100, color: 'primary' as const },
  { name: 'English', level: 'Fluent', pct: 100, color: 'primary' as const },
  { name: 'Japanese', level: 'Basic', pct: 30, color: 'accent' as const },
  { name: 'German', level: 'Basic', pct: 25, color: 'accent' as const },
]

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section id="skills" className="py-24 bg-muted">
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
            <span className="font-mono text-primary text-xs tracking-widest">02.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">Skills</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            {skillGroups.map((group, i) => (
              <div
                key={group.category}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300 group"
                style={{
                  transitionDelay: `${i * 60}ms`,
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${i * 60}ms, transform 0.6s ease ${i * 60}ms, background-color 0.28s ease, border-color 0.3s`,
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-sm text-primary font-semibold">{group.icon}</span>
                  <h3 className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-[13px] font-medium border cursor-default transition-all duration-200 ${
                        group.isPrimary
                          ? 'bg-primary/8 text-primary border-primary/20 hover:bg-primary/15'
                          : 'bg-accent/8 text-accent-ink border-accent/20 hover:bg-accent/15'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Languages */}
          <div
            className="p-6 rounded-xl border border-border bg-card"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s, background-color 0.28s ease, border-color 0.28s ease',
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-sm text-primary font-semibold">Aa</span>
              <h3 className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Languages</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {langs.map(l => (
                <div key={l.name}>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm font-medium text-foreground">{l.name}</span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase">{l.level}</span>
                  </div>
                  <div className="h-1 rounded-full bg-border overflow-hidden">
                    <div
                      className={`h-full rounded-full ${l.color === 'primary' ? 'bg-primary' : 'bg-accent'}`}
                      style={{
                        width: inView ? `${l.pct}%` : '0%',
                        transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1) 0.4s, background-color 0.28s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
