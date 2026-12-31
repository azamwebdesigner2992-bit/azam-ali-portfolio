import Reveal from "./Reveal";

// Numbered section heading with a ghost outline word behind it.
export default function SectionHeading({
  number,
  eyebrow,
  title,
  ghost,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  ghost: string;
  description?: string;
}) {
  return (
    <Reveal className="relative mb-12">
      <span className="ghost-word" aria-hidden="true">
        {ghost}
      </span>
      <p className="relative flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.24em] text-purple-500">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs text-white">
          {number}
        </span>
        {eyebrow}
      </p>
      <h2 className="relative mt-4 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">{title}</h2>
      {description && <p className="relative mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">{description}</p>}
    </Reveal>
  );
}
