export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-emerald-700 uppercase dark:text-emerald-400">
        {index && <span className="text-neutral-400 dark:text-neutral-600">{index}</span>}
        <span className="h-px w-8 bg-emerald-600/40 dark:bg-emerald-400/40" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-5xl dark:text-white">{title}</h2>
      {description && <p className="mt-4 text-neutral-600 md:text-lg dark:text-neutral-400">{description}</p>}
    </div>
  );
}
