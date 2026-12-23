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

        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
              <GraduationCap className="h-4 w-4 text-[#4F46E5]" />
              Education
            </div>

            <div className="grid flex-1 auto-rows-fr gap-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="editorial-card flex h-full flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold leading-snug text-[#111827]">
                        {edu.degree}
                      </h3>
                      <span className="shrink-0 whitespace-nowrap rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                        {edu.score}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-gray-700">{edu.institution}</p>
                    {edu.universityOrBoard && (
                      <p className="mt-0.5 text-xs text-gray-500">{edu.universityOrBoard}</p>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span>{edu.period}</span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        {edu.location}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
              <Award className="h-4 w-4 text-[#4F46E5]" />
              Certifications &amp; Training
            </div>

            <div className="grid flex-1 auto-rows-fr gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="editorial-card flex h-full flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold leading-snug text-[#111827]">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#4F46E5]">{cert.issuer}</p>
                      </div>
                      <span className="tech-tag shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                  {cert.focus && (
                    <p className="mt-4 text-xs leading-relaxed text-gray-600">{cert.focus}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
