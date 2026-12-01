import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

// One project card. All the text and links come from src/data/projects.js.
export default function ProjectCard({ project }) {
  const { title, description, technologies, image, githubUrl, liveUrl } = project;

  return (
    <article className="glass group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent-violet/40">
      {/* Screenshot, or an auto-generated mockup when no image is set */}
      <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-ink-800">
        {image ? (
          <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <div className="flex flex-1 items-center justify-center bg-gradient-to-br from-accent-violet/25 via-ink-800 to-accent-sky/20 px-4">
              <span className="text-center font-display text-xl font-bold text-white/90">{title}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-accent-sky">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex gap-3">
          <ProjectLink href={githubUrl} icon={FaGithub} label="GitHub" />
          <ProjectLink href={liveUrl} icon={FaExternalLinkAlt} label="Live Demo" primary />
        </div>
      </div>
    </article>
  );
}

// A button that becomes a disabled "Coming soon" label when the link is empty.
function ProjectLink({ href, icon: Icon, label, primary }) {
  if (!href) {
    return (
      <span
        className="btn cursor-not-allowed border border-white/10 text-slate-500"
        title="Link coming soon"
        aria-disabled="true"
      >
        <Icon aria-hidden="true" /> {label}: coming soon
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={primary ? "btn-primary" : "btn-ghost"}>
      <Icon aria-hidden="true" /> {label}
    </a>
  );
}
