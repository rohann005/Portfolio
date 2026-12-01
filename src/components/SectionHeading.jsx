// Reusable heading used at the top of every section.
export default function SectionHeading({ id, title, subtitle }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 id={id} className="font-display text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-slate-400">{subtitle}</p>}
    </div>
  );
}
