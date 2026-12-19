import { site } from "@/lib/site";

/**
 * The business phone number as it's displayed on the site: the number itself, with the memorable
 * version (site.phoneWord, "0468 2 SWEPT") set smaller underneath. Use inside the existing tel: link.
 * The word line is aria-hidden so screen readers announce the number once.
 */
export function PhoneNumber({ className = "", wordClassName = "" }: { className?: string; wordClassName?: string }) {
  if (!site.phone) return null;
  return (
    <span className={`inline-flex flex-col items-start text-left leading-none ${className}`}>
      <span className="leading-tight">{site.phone}</span>
      {site.phoneWord && (
        <span aria-hidden="true" className={`mt-[0.2em] whitespace-nowrap text-[0.6em] font-bold uppercase leading-none tracking-[0.16em] opacity-75 ${wordClassName}`}>
          {site.phoneWord}
        </span>
      )}
    </span>
  );
}
