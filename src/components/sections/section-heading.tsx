export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 text-sm font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-5xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-neutral-600 md:text-lg dark:text-neutral-400">{description}</p>
      )}
    </div>
  );
}
