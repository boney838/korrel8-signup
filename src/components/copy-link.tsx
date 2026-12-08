"use client";

import { useState } from "react";

export function CopyLink({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the link is still selectable in the field.
    }
  }

  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row">
      <label htmlFor="user-link" className="sr-only">
        Your link
      </label>
      <input
        id="user-link"
        readOnly
        value={link}
        onFocus={(e) => e.currentTarget.select()}
        className="min-w-0 flex-1 rounded-lg border border-black/15 bg-black/[0.03] px-3 py-2.5 font-mono text-sm dark:border-white/15 dark:bg-white/[0.06]"
      />
      <button
        type="button"
        onClick={copy}
        className="rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {copied ? "Copied" : "Copy link"}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
