import { site } from "@/lib/site";

/** Facebook "f" logo (Simple Icons, CC0). Filled, so it uses currentColor. */
export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  );
}

/**
 * Link to Swept's Facebook page (site.facebook). Opens in a new tab.
 * - footer: round icon button beside "Get a free quote" on the navy footer
 * - contact: a row in the contact page's contact list, matching phone and email
 */
export function FacebookLink({ variant }: { variant: "footer" | "contact" }) {
  if (!site.facebook) return null;
  const common = { href: site.facebook, target: "_blank", rel: "me noopener noreferrer" } as const;
  if (variant === "footer") {
    return (
      <a {...common} aria-label="Swept Cleaning on Facebook (opens in a new tab)" title="Swept Cleaning on Facebook" className="grid size-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-navy focus-visible:bg-white focus-visible:text-navy">
        <FacebookIcon className="size-6" />
      </a>
    );
  }
  return (
    <a {...common} className="group flex gap-4 font-display text-xl font-semibold text-navy">
      <FacebookIcon className="size-6 shrink-0 text-violet" />
      <span>Facebook<span className="sr-only"> (opens in a new tab)</span></span>
    </a>
  );
}
