import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, copy, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-4xl leading-tight text-cinnamon-900 md:text-5xl">
          {title}
        </h2>
        {copy ? <p className="mt-4 text-base leading-7 text-muted-foreground">{copy}</p> : null}
      </div>
      {action}
    </div>
  );
}
