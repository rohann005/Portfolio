import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";

export default function GitHubSection() {
  // If the chart image can't load (for example offline), we hide it instead of showing a broken image.
  const [chartFailed, setChartFailed] = useState(false);

  // This free service draws your REAL public contribution graph. Format: /<colour>/<username>
  const chartUrl = `https://ghchart.rshah.org/8b5cf6/${siteConfig.githubUsername}`;

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="glass p-6 sm:p-10">
        <h2 id="github-title" className="font-display text-3xl font-bold text-white sm:text-4xl">
          Explore my code on GitHub
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          I'm always building and improving my projects. You can follow my work, browse the code and see how it changes over time.
        </p>

        {!chartFailed && (
          <div className="mt-8 overflow-x-auto rounded-xl bg-white/90 p-4">
            <img
              src={chartUrl}
              alt={`GitHub contribution graph for ${siteConfig.githubUsername}`}
              loading="lazy"
              className="min-w-[640px]"
              onError={() => setChartFailed(true)}
            />
          </div>
        )}

        <a href={siteConfig.github} target="_blank" rel="noreferrer" className="btn-primary mt-8">
          <FaGithub aria-hidden="true" /> Visit my GitHub profile
        </a>
      </div>
    </section>
  );
}
