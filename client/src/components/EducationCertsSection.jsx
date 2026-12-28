import { Award, GraduationCap, MapPin } from 'lucide-react';

export default function EducationCertsSection({ education, certifications }) {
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

          {/* Certifications — 3-Column Equal Grid (2 balanced rows of 3) */}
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
                  className="editorial-card flex h-full flex-col rounded-2xl p-5"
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

                  {cert.focus && (
                    <p className="mt-auto border-t border-gray-100 pt-3.5 text-xs leading-relaxed text-gray-500">
                      {cert.focus}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
