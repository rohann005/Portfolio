import { siteConfig } from "../data/siteConfig";

// The editor-style card in the hero. Each row is one line of the "code".
// Colours: key = sky blue, string = soft green, plain = grey.
const rows = [
  { key: "name", value: siteConfig.name },
  { key: "role", value: siteConfig.footerRole },
  { key: "location", value: "Faridabad, India" },
  { key: "education", value: "BCA, MDU" },
  { key: "learning", value: siteConfig.currentlyLearning.join(", ") },
];

export default function CodeCard() {
  return (
    <div className="glass animate-float overflow-hidden shadow-2xl shadow-accent-violet/10" aria-hidden="true">
      {/* Fake window bar */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-3 font-mono text-xs text-slate-500">developer.js</span>
      </div>

      <pre className="overflow-x-auto p-2 font-mono text-[13px] leading-7 sm:text-sm">
        <code>
          <span className="text-accent-violet">const</span> <span className="text-white">developer</span> = {"{"}
          {"\n"}
          {rows.map((row) => (
            <span key={row.key}>
              {"  "}
              <span className="text-accent-sky">{row.key}</span>: <span className="text-emerald-300">"{row.value}"</span>,{"\n"}
            </span>
          ))}
          {"}"};
        </code>
      </pre>
    </div>
  );
}
