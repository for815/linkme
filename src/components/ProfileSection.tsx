import Image from "next/image";
import type { ProfileInfo } from "@/types/linkme";

interface ProfileSectionProps {
  profile: ProfileInfo;
}

/**
 * Displays the user's circular avatar, name, optional handle, and one-line bio.
 */
export function ProfileSection({ profile }: ProfileSectionProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative mb-4 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-pink-500 p-1 shadow-lg shadow-indigo-500/20 dark:shadow-indigo-950/50">
        <div className="h-24 w-24 overflow-hidden rounded-full bg-white ring-2 ring-white dark:bg-slate-900 dark:ring-slate-900 sm:h-28 sm:w-28">
          <Image
            src={profile.avatarUrl}
            alt={`${profile.name} 프로필 사진`}
            width={112}
            height={112}
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
        {profile.name}
      </h1>

      {profile.handle && (
        <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
          {profile.handle}
        </p>
      )}

      <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
        {profile.bio}
      </p>
    </header>
  );
}
