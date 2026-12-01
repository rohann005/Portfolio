import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { navLinks, siteConfig } from "../data/siteConfig";

export default function Navbar() {
  // isOpen controls the mobile menu (true = visible)
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-900/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-display text-lg font-bold text-white">
          {siteConfig.name}
        </a>

        {/* Desktop links (hidden on small screens) */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-slate-400 transition hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2">
              Resume
            </a>
          </li>
        </ul>

        {/* Hamburger button (only on small screens) */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-200 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="border-t border-white/10 bg-ink-900/95 px-5 pb-5 pt-2 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu} className="block py-3 text-slate-300">
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu} className="btn-primary w-full">
              Resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
