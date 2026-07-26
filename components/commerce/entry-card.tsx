import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type EntryCardProps = {
  href: string;
  icon: LucideIcon;
  label: string;
  title: string;
  copy: string;
};

export function EntryCard({ href, icon: Icon, label, title, copy }: EntryCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-md border border-cinnamon-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-premium sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800 ring-1 ring-gold-300/40">
          <Icon className="h-5 w-5" />
        </span>
        <ArrowRight className="h-5 w-5 text-cinnamon-400 transition duration-300 group-hover:translate-x-1 group-hover:text-cinnamon-800" />
      </div>
      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
        {label}
      </p>
      <h3 className="mt-3 font-display text-3xl leading-tight text-cinnamon-900 sm:text-4xl">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        {copy}
      </p>
    </Link>
  );
}
