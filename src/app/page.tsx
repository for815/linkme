import { Link2 } from "lucide-react";
import { LinkCardList } from "@/components/LinkCardList";
import { ProfileSection } from "@/components/ProfileSection";
import { ShareButton } from "@/components/ShareButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DEFAULT_LINKS, DEFAULT_PROFILE } from "@/data/profile";

export default function HomePage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/40 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-pink-400/15 blur-3xl dark:bg-violet-600/15"
      />

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-6 sm:px-6 sm:py-10">
        {/* Top utility bar */}
        <div className="mb-4 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200">
            <Link2 className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
            <span>링크미</span>
          </div>

          <div className="flex items-center gap-2">
            <ShareButton />
            <ThemeToggle />
          </div>
        </div>

        {/* Main mobile-first profile & links container */}
        <div className="flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white/70 px-5 py-8 shadow-xl shadow-slate-200/50 backdrop-blur-xl dark:border-slate-800/90 dark:bg-slate-900/60 dark:shadow-black/40 sm:px-7 sm:py-9">
          <ProfileSection profile={DEFAULT_PROFILE} />
          <LinkCardList links={DEFAULT_LINKS} />

          <footer className="pt-6 text-center">
            <p
              aria-hidden="true"
              className="text-lg font-bold tracking-[0.35em] text-slate-300 dark:text-slate-700"
            >
              ...
            </p>
            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
              Powered by <span className="font-semibold text-slate-500 dark:text-slate-400">링크미</span>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
