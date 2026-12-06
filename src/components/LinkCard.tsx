import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Github,
  Instagram,
  Mail,
  MessageCircle,
  MousePointerClick,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import type { LinkCategory, LinkItem } from "@/types/linkme";

const CATEGORY_ICON_MAP: Record<LinkCategory, LucideIcon> = {
  github: Github,
  blog: BookOpen,
  youtube: Youtube,
  instagram: Instagram,
  x: MessageCircle,
  portfolio: Briefcase,
  email: Mail,
};

const CATEGORY_BADGE_CLASS_MAP: Record<LinkCategory, string> = {
  github: "bg-slate-900 text-white dark:bg-slate-700 dark:text-slate-100",
  blog: "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300",
  youtube: "bg-rose-500/15 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300",
  instagram: "bg-pink-500/15 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300",
  x: "bg-sky-500/15 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300",
  portfolio: "bg-indigo-500/15 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300",
  email: "bg-amber-500/15 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300",
};

interface LinkCardProps {
  link: LinkItem;
  clickCount: number;
  onSelect: (id: string) => void;
}

/**
 * Interactive link card displaying platform icon, title, subtitle, and live click count.
 */
export function LinkCard({ link, clickCount, onSelect }: LinkCardProps) {
  const Icon = CATEGORY_ICON_MAP[link.category];
  const badgeClass = CATEGORY_BADGE_CLASS_MAP[link.category];
  const isHttpLink = /^https?:\/\//i.test(link.url);

  return (
    <a
      href={link.url}
      target={isHttpLink ? "_blank" : undefined}
      rel={isHttpLink ? "noopener noreferrer" : undefined}
      onClick={() => onSelect(link.id)}
      className="group flex min-h-[68px] w-full items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/90 px-4 py-3.5 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-md active:translate-y-0 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-500/60 dark:hover:bg-slate-900"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${badgeClass}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0 text-left">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-base">
            {link.title}
          </p>
          {link.subtitle && (
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              {link.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span
          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          title={`클릭 수 ${clickCount}회`}
        >
          <MousePointerClick className="h-3 w-3 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
          {clickCount.toLocaleString("ko-KR")}
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500 dark:text-slate-500 dark:group-hover:text-indigo-400"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}
