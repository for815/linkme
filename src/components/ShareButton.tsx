"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/**
 * Copies the current LinkMe page URL to the clipboard with brief visual feedback.
 */
export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopyUrl}
      aria-label="프로필 링크 복사"
      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md transition hover:border-slate-300 hover:bg-white active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span className="text-emerald-600 dark:text-emerald-400">복사됨</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          <span>공유</span>
        </>
      )}
    </button>
  );
}
