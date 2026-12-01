import { timeline } from "../data/timeline";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        title="Experience and learning"
        subtitle="My education and how my skills have grown, step by step."
      />

      {/* The vertical line sits on the left; each entry has a dot on it */}
      <ol className="relative ml-3 max-w-3xl border-l border-white/15">
        {timeline.map((item) => (
          <li key={item.title} className="mb-10 ml-8 last:mb-0">
            <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink-900 bg-gradient-to-br from-accent-violet to-accent-sky" />
            <p className="text-sm text-accent-sky">{item.period}</p>
            <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-slate-400">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
