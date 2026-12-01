import { FaGithub, FaLinkedin } from "react-icons/fa";
import { navLinks, siteConfig } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-white">{siteConfig.name}</p>
          <p className="text-sm text-slate-500">{siteConfig.footerRole}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-slate-400 transition hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-5 text-xl text-slate-400">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="transition hover:text-white"><FaGithub /></a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="transition hover:text-white"><FaLinkedin /></a>
        </div>
      </div>
      {/* The year updates automatically */}
      <p className="border-t border-white/5 py-5 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </p>
    </footer>
  );
}
