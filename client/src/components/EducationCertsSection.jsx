import { useState } from 'react';
import { Award, ExternalLink, Eye, GraduationCap, MapPin, Trophy } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function EducationCertsSection({
  education,
  certifications,
  achievements = [],
  ownerName,
}) {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="education" className="border-t border-[#E5E7EB] py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#4F46E5]">
            04 · Education &amp; Certifications
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Academic Record &amp; Training
          </h2>
        </div>

        <div className="space-y-10">
          {/* Education — 3-Column Equal Grid */}
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#111827]">
              <GraduationCap className="h-4 w-4 text-[#4F46E5]" />
              Education
            </div>

            <div className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-3">
              {education.map((edu) => (
                <article
                  key={edu.degree}
                  className="editorial-card flex h-full flex-col rounded-2xl p-5"
                >
                  <div className="pb-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
                        {edu.score}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold leading-snug text-[#111827]">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-gray-700">{edu.institution}</p>
                    {edu.universityOrBoard && (
                      <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                        {edu.universityOrBoard}
                      </p>
                    )}
                  </div>

                  <div className="mt-auto space-y-1.5 border-t border-gray-100 pt-3.5 text-xs text-gray-500">
                    <p className="font-medium text-gray-600">{edu.period}</p>
                    {edu.location && (
                      <p className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 shrink-0 text-gray-400" />
                        <span>{edu.location}</span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Achievements Highlight */}
          {Array.isArray(achievements) && achievements.length > 0 && (
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <Trophy className="h-4 w-4 text-[#4F46E5]" />
                Achievements
              </div>

              <div className="grid gap-4">
                {achievements.map((item) => (
                  <article
                    key={item.title}
                    className="editorial-card flex flex-col gap-2 rounded-2xl border-l-4 border-l-[#4F46E5] p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">{item.title}</h3>
                      {item.detail && (
                        <p className="mt-1 text-xs leading-relaxed text-gray-600">{item.detail}</p>
                      )}
                    </div>
                    <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
                      1st Place · Internal Round
                    </span>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Certifications — 3-Column Equal Grid with View Modal & Verification Links */}
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <Award className="h-4 w-4 text-[#4F46E5]" />
                Certifications &amp; Training
              </div>
              <span className="font-mono text-xs text-gray-400">
                {certifications.length} Verified
              </span>
            </div>

            <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <article
                  key={`${cert.issuer}-${cert.title}`}
                  className="editorial-card-lift flex h-full flex-col rounded-2xl p-5"
                >
                  <div className="pb-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#4F46E5]">{cert.issuer}</span>
                      <span className="tech-tag shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-[11px] font-medium">
                        {cert.year}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold leading-snug text-[#111827]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-auto space-y-3 border-t border-gray-100 pt-3.5">
                    {cert.focus && (
                      <p className="text-xs leading-relaxed text-gray-500">{cert.focus}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#4F46E5] transition hover:bg-[#4F46E5] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:text-[#111827]"
                        >
                          Verify
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        ownerName={ownerName}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
