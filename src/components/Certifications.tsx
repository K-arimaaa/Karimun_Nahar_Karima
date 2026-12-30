import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import aiFluencyPreview from '../imports/certificate-previews/ai-fluency.jpg'
import claude101Preview from '../imports/certificate-previews/claude-101.jpg'
import superpresentationsPreview from '../imports/certificate-previews/ai-superpresentations.jpg'
import zeroCodePreview from '../imports/certificate-previews/zero-code-app.jpg'
import communicationPreview from '../imports/certificate-previews/ai-powered-communication.jpg'
import workflowsPreview from '../imports/certificate-previews/ai-workflows-and-agents.jpg'
import promptEngineeringPreview from '../imports/certificate-previews/genai-prompt-engineering.jpg'
import networkingPreview from '../imports/certificate-previews/network-smarter.jpg'
import brandingPreview from '../imports/certificate-previews/personal-branding.jpg'

const certificateBase = `${import.meta.env.BASE_URL}documents/certificates/`
const grameenphone = 'Grameenphone Academy'
const certifications = [
  { slug: 'ai-fluency', preview: aiFluencyPreview, title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', issued: '2026' },
  { slug: 'claude-101', preview: claude101Preview, title: 'Claude 101', issuer: 'Anthropic', issued: '2026' },
  { slug: 'ai-superpresentations', preview: superpresentationsPreview, title: 'AI+Superpresentations', issuer: grameenphone, issued: 'June 30, 2026' },
  { slug: 'zero-code-app', preview: zeroCodePreview, title: 'Zero-Code App @ vibe coding', issuer: grameenphone, issued: 'June 25, 2026' },
  { slug: 'ai-powered-communication', preview: communicationPreview, title: 'AI-Powered Communication', issuer: grameenphone, issued: 'June 22, 2026' },
  { slug: 'ai-workflows-and-agents', preview: workflowsPreview, title: 'AI Workflows and Agents', issuer: grameenphone, issued: 'June 21, 2026' },
  { slug: 'genai-prompt-engineering', preview: promptEngineeringPreview, title: 'GenAI & Prompt Engineering', issuer: grameenphone, issued: 'June 11, 2026' },
  { slug: 'network-smarter', preview: networkingPreview, title: 'Network Smarter with AI', issuer: grameenphone, issued: 'June 1, 2026' },
  { slug: 'personal-branding', preview: brandingPreview, title: 'Personal Branding in AI Era', issuer: grameenphone, issued: 'May 10, 2026' },
]

function CertificateCard({ cert }: { cert: (typeof certifications)[number] }) {
  const [failedPreview, setFailedPreview] = useState<string>()

  return (
    <a
      href={`${certificateBase}${cert.slug}.pdf`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${cert.title} certificate (PDF, opens in a new tab)`}
      className="group flex min-w-0 flex-col rounded-xl border border-border bg-card p-3 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
    >
      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-lg border border-border bg-muted">
        {failedPreview === cert.preview ? (
          <span className="px-4 text-center text-sm text-muted-foreground">Preview unavailable. Open the PDF to view the certificate.</span>
        ) : (
          <img
            src={cert.preview}
            alt=""
            decoding="async"
            onError={() => setFailedPreview(cert.preview)}
            className="absolute inset-0 h-full w-full object-contain"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <h3 className="font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{cert.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{cert.issuer} · {cert.issued}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-primary">
          View PDF
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </span>
      </div>
    </a>
  )
}

export default function Certifications() {
  const { ref, inView } = useInView()

  return (
    <section id="certifications" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(32px)',
          }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-primary text-xs tracking-widest">05.</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">Certifications</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <p className="mb-8 text-sm text-muted-foreground">
            Certificates from Anthropic and Grameenphone Academy. Select a certificate to open the original PDF.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {certifications.map((cert) => <CertificateCard key={cert.slug} cert={cert} />)}
          </div>

          {/* AI interest note */}
          <div
            className="p-5 rounded-xl border max-w-2xl"
            style={{
              borderColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
              background: "color-mix(in srgb, var(--accent) 6%, transparent)",
            }}
          >
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="text-accent-ink font-semibold">Additional coursework</span> — AI Career Edge Program,
              Generative AI for Everyone, and Crack Your Next Job with AI (Grameenphone Academy, 2026).
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
