import { useState } from 'react';
import { BarChart3, Cpu, Database, Layers, Sparkles, Terminal, Wrench } from 'lucide-react';

const iconMap = {
  terminal: Terminal,
  cpu: Cpu,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  'bar-chart': BarChart3,
  wrench: Wrench,
};

export default function SkillsSection({ skills }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...skills.map((s) => s.category)];
  const visibleSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="border-t border-[#E5E7EB] py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-7">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#4F46E5]">
            02 · Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Core Technologies &amp; Tools
          </h2>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#4F46E5] text-white'
                    : 'border border-[#E5E7EB] bg-white text-gray-600 hover:border-gray-300 hover:text-[#111827]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((group) => {
            const Icon = iconMap[group.icon] || Terminal;
            return (
              <div key={group.category} className="editorial-card-lift rounded-2xl p-5">
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#111827]">{group.category}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
