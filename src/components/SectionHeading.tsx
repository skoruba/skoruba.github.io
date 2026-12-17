import { ArrowRight } from "lucide-react";

interface Props {
  id: string;
  /** Small label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Link on the right of the heading, e.g. "All articles". */
  action?: { label: string; href: string };
  /** "h1" when the heading is the title of the page. */
  as?: "h1" | "h2";
}

const SectionHeading = ({ id, eyebrow, title, description, action, as: Tag = "h2" }: Props) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-10">
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`mt-2 scroll-mt-24 font-extrabold tracking-tight text-slate-900 dark:text-white ${
          Tag === "h1" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">{description}</p>
      )}
    </div>
    {action && (
      <a
        href={action.href}
        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-300"
      >
        {action.label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    )}
  </div>
);

export default SectionHeading;
