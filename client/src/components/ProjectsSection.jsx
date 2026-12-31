import { useState } from 'react';
import { ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';

export default function ProjectsSection({ projects }) {
  const [filter, setFilter] = useState('All');

  const orderedProjects = [...projects].sort((a, b) => {
    const aPrimary = /my_prints/i.test(a.title || '') ? 0 : 1;
    const bPrimary = /my_prints/i.test(b.title || '') ? 0 : 1;
    return aPrimary - bPrimary;
  });

  const categories = ['All', ...new Set(orderedProjects.map((p) => p.category).filter(Boolean))];
  const filteredProjects =
    filter === 'All' ? orderedProjects : orderedProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-t border-[#E5E7EB] py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#4F46E5]">
              03 · Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Selected Engineering Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? 'bg-[#4F46E5] text-white'
                    : 'border border-[#E5E7EB] bg-white text-gray-600 hover:border-gray-300 hover:text-[#111827]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Project Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.title}
              className="editorial-card-lift flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-medium text-[#4F46E5]">
                    {project.category || 'Featured'}
                  </span>
                  <span className="font-mono text-xs text-gray-400">
                    {project.year || '2026'} · 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#111827]">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm font-medium text-gray-500">
                    {project.subtitle}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {project.description}
                </p>

                {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-gray-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="tech-tag rounded-md px-2 py-0.5 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#4338CA]"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition hover:border-gray-300 hover:bg-gray-50"
                    >
                      <Github className="h-3.5 w-3.5 text-gray-700" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
