export default function AboutSection({ portfolio }) {
  const { summary, additionalInfo } = portfolio;

  return (
    <section id="about" className="border-t border-[#E5E7EB] py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#4F46E5]">
            01 · About
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Engineering Profile
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="editorial-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
              Summary
            </h3>
            <p className="mt-3 text-base leading-relaxed text-gray-700">{summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {additionalInfo.areasOfInterest.map((area) => (
                <span
                  key={area}
                  className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="editorial-card rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
              Strengths &amp; Languages
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm text-[#111827]">
              {additionalInfo.coreStrengths.map((strength, idx) => (
                <li
                  key={strength}
                  className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-0 last:pb-0"
                >
                  <span className="font-medium">{strength}</span>
                  <span className="font-mono text-xs text-gray-400">0{idx + 1}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-[#E5E7EB] pt-4">
              <p className="text-xs font-medium text-gray-500">Languages</p>
              <div className="mt-2 flex gap-2">
                {additionalInfo.languages.map((lang) => (
                  <span
                    key={lang}
                    className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
