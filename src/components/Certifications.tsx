import { useInView } from '../hooks/useInView'

const certifications = [
  { title: "AI Career Edge Program", issuer: "Grameenphone Academy", year: "2026" },
  { title: "Generative AI for Everyone", issuer: "Grameenphone Academy", year: "2026" },
  { title: "Crack Your Next Job with AI", issuer: "Grameenphone Academy", year: "2026" },
  { title: "Claude 101", issuer: "Anthropic", year: "2026" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" },
]

export default function Certifications() {
  const { ref, inView } = useInView()

  return (
    <section id="certifications" className="py-24 bg-muted/30">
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
            <span className="font-mono text-primary text-xs tracking-widest">05.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">Certifications</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex items-start gap-3.5 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms, border-color 0.3s, box-shadow 0.3s`,
                }}
              >
                <div
                  className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                  style={{ background: "var(--primary)" }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground group-hover:text-primary transition-colors leading-snug">
                    {cert.title}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                    {cert.issuer} &middot; {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* AI interest note */}
          <div
            className="p-5 rounded-xl border max-w-2xl"
            style={{
              borderColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
              background: "color-mix(in srgb, var(--accent) 6%, transparent)",
            }}
          >
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              <span className="text-accent font-semibold">AI-focused learning track</span> — Completed
              multiple certifications in generative AI, prompt engineering, and AI-augmented workflows
              from Grameenphone Academy and Anthropic.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
