import { ArrowRight, Github, MapPin } from 'lucide-react';

const HERO_ROLES = [
  'Full Stack Developer',
  'Data Science',
  'AI/ML',
  'AI Application Developer',
];

export default function Hero({ portfolio }) {
  const { owner, stats } = portfolio;
  const visibleStats = (stats || [])
    .filter((stat) => !stat.label?.toLowerCase().includes('canvas'))
    .slice(0, 3);

  return (
    <section id="top" className="pt-5 pb-14 sm:pt-7 sm:pb-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{owner.availability}</span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center gap-1 text-gray-500">
                <MapPin className="h-3 w-3 text-[#4F46E5]" />
                Bangalore, India
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
              Nagesha H
            </h1>

            <div className="neon-role-card mt-5 max-w-xl">
              <div className="neon-role-card-inner px-5 py-6 text-center sm:px-7 sm:py-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F46E5]">
                  Target Roles &amp; Focus
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {HERO_ROLES.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-1.5 text-sm font-semibold text-[#111827] sm:text-[15px]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Final-year Computer Science &amp; Engineering student (CGPA 8.55/10) building
              full-stack MERN applications with REST APIs, JWT authentication, and an AI chat and
              voice assistant — actively developing skills in Data Science and AI/ML.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={owner.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-gray-300 hover:bg-gray-50"
              >
                <Github className="h-4 w-4 text-gray-700" />
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Right Minimalist Editorial Portrait Card */}
          <div className="lg:col-span-5">
            <div className="editorial-card mx-auto max-w-sm overflow-hidden rounded-2xl p-3 shadow-xs">
              <div className="aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-gray-100">
                <img
                  src="/profile.jpg"
                  alt="Nagesha H portrait"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="text-sm font-semibold text-[#111827]">{owner.name}</p>
                  <p className="text-xs text-gray-500">B.E. CSE · VTU · Class of 2027</p>
                </div>
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-medium text-[#4F46E5]">
                  Full Stack + AI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Metric Strip (3 cards) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {visibleStats.map((stat) => (
            <div key={stat.label} className="editorial-card rounded-xl p-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xl font-bold tracking-tight text-[#111827]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-gray-500">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
