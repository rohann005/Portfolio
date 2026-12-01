import { skillCategories } from "../data/skills";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        title="Skills"
        subtitle="The technologies I use to build and ship web applications."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map(({ title, icon: CategoryIcon, items }) => (
          <article key={title} className="glass p-6 transition hover:border-accent-violet/40">
            <h3 className="mb-5 flex items-center gap-3 font-display text-lg font-semibold text-white">
              <CategoryIcon className="text-accent-violet" aria-hidden="true" />
              {title}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {items.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:border-accent-sky/50"
                >
                  <Icon className="text-accent-sky" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
