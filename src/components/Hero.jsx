import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";
import CodeCard from "./CodeCard";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* Soft gradient glows in the background (purely decorative) */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent-violet/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-accent-sky/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-2 lg:gap-16 lg:pb-28">
        {/* Left: text */}
        <div>
          <p className="animate-rise text-slate-400">Hi, I'm</p>
          <h1
            id="hero-title"
            className="animate-rise font-display text-4xl font-bold leading-tight text-white sm:text-5xl"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="gradient-text">{siteConfig.name}</span>
          </h1>
          <p
            className="animate-rise mt-3 font-display text-xl text-slate-200 sm:text-2xl"
            style={{ animationDelay: "0.2s" }}
          >
            {siteConfig.role}
          </p>
          <p
            className="animate-rise mt-5 max-w-xl leading-relaxed text-slate-400"
            style={{ animationDelay: "0.3s" }}
          >
            {siteConfig.heroDescription}
          </p>

          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.4s" }}>
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-ghost">Contact Me</a>
            <a href={siteConfig.resumeUrl} download className="btn-ghost">
              <FaDownload aria-hidden="true" /> Download Resume
            </a>
          </div>

          <div className="animate-rise mt-8 flex gap-5 text-2xl text-slate-400" style={{ animationDelay: "0.5s" }}>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="transition hover:text-white">
              <FaGithub />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="transition hover:text-white">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right: editor-style card */}
        <div className="animate-rise" style={{ animationDelay: "0.35s" }}>
          <CodeCard />
        </div>
      </div>
    </section>
  );
}
