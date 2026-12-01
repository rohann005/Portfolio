import { FaCode, FaGraduationCap, FaLayerGroup, FaSeedling } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";
import { projects } from "../data/projects";
import SectionHeading from "./SectionHeading";

// Small stat cards. The project count is calculated from projects.js, so it is always accurate.
const stats = [
  { icon: FaGraduationCap, label: siteConfig.yearLabel },
  { icon: FaCode, label: "Full-Stack Development" },
  { icon: FaLayerGroup, label: `${projects.length} Projects` },
  { icon: FaSeedling, label: "Continuous Learning" },
];

export default function About() {
  const initials = siteConfig.name.split(" ").map((word) => word[0]).join("");

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title" title="About me" />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        {/* Photo, or initials if no photo is set in siteConfig.js */}
        <div className="glass flex items-center gap-5 p-5">
          {siteConfig.profilePhoto ? (
            <img src={siteConfig.profilePhoto} alt={siteConfig.name} className="h-24 w-24 rounded-2xl object-cover" />
          ) : (
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-sky font-display text-3xl font-bold text-ink-900">
              {initials}
            </div>
          )}
          <div>
            <p className="font-display text-xl font-semibold text-white">{siteConfig.name}</p>
            <p className="text-sm text-slate-400">{siteConfig.education}</p>
            <p className="text-sm text-slate-500">{siteConfig.location}</p>
          </div>
        </div>

        <div>
          <div className="space-y-4 leading-relaxed text-slate-400">
            {siteConfig.aboutParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ icon: Icon, label }) => (
              <li key={label} className="glass p-4 transition hover:-translate-y-1 hover:border-accent-sky/40">
                <Icon className="mb-3 text-accent-sky" aria-hidden="true" />
                <span className="text-sm font-semibold text-slate-200">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
