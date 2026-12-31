import { Printer, X, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose, portfolio }) {
  if (!isOpen) return null;

  const {
    owner,
    summary,
    skills,
    projects,
    achievements = [],
    education,
    certifications,
    additionalInfo,
  } = portfolio;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-xs">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">{owner.name}</h2>
            <p className="text-sm font-medium text-[#4F46E5]">{owner.role}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] hover:bg-gray-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-[#E5E7EB] bg-white p-1.5 text-gray-500 hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-sm text-gray-700">
          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
              {owner.location}
            </span>
            {owner.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-[#4F46E5]" />
                {owner.phone}
              </span>
            )}
            <a
              href={`mailto:${owner.email}`}
              className="inline-flex items-center gap-1 hover:text-[#4F46E5]"
            >
              <Mail className="h-3.5 w-3.5 text-[#4F46E5]" />
              {owner.email}
            </a>
            {owner.linkedin && (
              <a
                href={owner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#4F46E5]"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {owner.github && (
              <a
                href={owner.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#4F46E5]"
              >
                GitHub <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div>
            <h3 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Professional Summary
            </h3>
            <p className="leading-relaxed">{summary}</p>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs">
              {skills.map((s) => (
                <p key={s.category}>
                  <strong className="text-[#111827]">{s.category}:</strong> {s.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Projects
            </h3>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.title} className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-[#111827]">{p.title}</strong>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4F46E5] hover:underline"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-gray-500">
                    {p.techStack.join(' · ')}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-gray-600">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {Array.isArray(achievements) && achievements.length > 0 && (
            <div>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Achievements
              </h3>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {achievements.map((a) => (
                  <li key={a.title}>
                    <strong className="text-[#111827]">{a.title}:</strong> {a.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Education
              </h3>
              <div className="space-y-2 text-xs">
                {education.map((e) => (
                  <div key={e.degree}>
                    <p className="font-semibold text-[#111827]">{e.degree}</p>
                    <p className="text-gray-500">
                      {e.institution} · {e.score}
                    </p>
                    {e.period && <p className="text-gray-400">{e.period}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Certifications &amp; Info
              </h3>
              <ul className="space-y-1 text-xs">
                {certifications.map((c) => (
                  <li key={`${c.issuer}-${c.title}`}>
                    <strong className="text-[#111827]">{c.title}</strong> — {c.issuer} ({c.year})
                  </li>
                ))}
              </ul>
              {additionalInfo.coreStrengths?.length > 0 && (
                <p className="mt-3 text-xs text-gray-600">
                  <strong className="text-[#111827]">Strengths:</strong>{' '}
                  {additionalInfo.coreStrengths.join(', ')}
                </p>
              )}
              {additionalInfo.areasOfInterest?.length > 0 && (
                <p className="mt-1 text-xs text-gray-600">
                  <strong className="text-[#111827]">Interests:</strong>{' '}
                  {additionalInfo.areasOfInterest.join(', ')}
                </p>
              )}
              <p className="mt-1 text-xs text-gray-600">
                <strong className="text-[#111827]">Languages:</strong>{' '}
                {additionalInfo.languages.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
