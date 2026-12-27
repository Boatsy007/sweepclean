"use client";

import { useEffect, useRef } from "react";

const EASYWORK_ORIGIN = "https://forms.easywork.au";
const MAX_HEIGHT = 12000;

/**
 * An Easywork form, shown in an iframe that grows to the form's own height.
 *
 * - `src` is the address from Easywork's "Copy code" (https://forms.easywork.au/embed/…). It is set by the script
 *   below, so the form needs JavaScript. Any other address leaves the box empty.
 * - `headerHeight` is the height in pixels of the website's sticky header, so a message the form scrolls to
 *   isn't hidden behind it.
 * - The form only sends its height, how far down to scroll after Next or Send, and that an enquiry was received
 *   (`onSent`, called once at most for each form shown). It never sends answers.
 * - Easywork shows the form only on the website addresses saved in the form's settings: on previews and
 *   localhost the frame stays empty. Always put the phone number and email address next to it as ordinary text.
 * - Don't wrap it in `.card` or `.reveal`: their scroll animation would clip a form taller than the screen.
 * - `opening` adds answers after the "#" of the address (src/lib/easywork.ts), read once the page is in the browser.
 * - `eager` loads it at once (a form above the fold); `className` keeps room for it until it says its height;
 *   `onHeard` is called when it first says anything; `noscript={null}` leaves the no-JavaScript line to the caller.
 */
export function EasyworkForm({
  src, title, headerHeight = 0, onSent, opening, eager, className, onHeard,
  noscript = "This form needs JavaScript. Please call or email us instead.",
}: {
  src: string; title: string; headerHeight?: number; onSent?: () => void;
  opening?: () => string; eager?: boolean; className?: string; onHeard?: () => void; noscript?: string | null;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const told = useRef(false);
  const sent = useRef(onSent);
  const heard = useRef(onHeard);
  const answers = useRef(opening);
  useEffect(() => { sent.current = onSent; heard.current = onHeard; answers.current = opening; });
  useEffect(() => {
    const frame = ref.current;
    if (!frame || !src.startsWith(`${EASYWORK_ORIGIN}/embed/`)) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== EASYWORK_ORIGIN || e.source !== frame.contentWindow) return;
      heard.current?.();
      if (e.data?.type === "easywork:form-sent" && !told.current) {
        told.current = true;
        sent.current?.();
      }
      if (e.data?.type !== "easywork:form-size") return;
      const { height, show } = e.data as { height?: unknown; show?: unknown };
      if (typeof height === "number" && height >= 1) frame.style.height = `${Math.min(Math.ceil(height), MAX_HEIGHT)}px`;
      if (typeof show === "number" && show >= 0 && show <= MAX_HEIGHT) {
        const at = frame.getBoundingClientRect().top + show;
        if (at < headerHeight || at > window.innerHeight - 40) window.scrollBy(0, at - Math.max(100, headerHeight + 24));
      }
    };
    window.addEventListener("message", onMessage);
    // Only now: the form may tell its height just once, and that message must not be missed.
    const address = src + (answers.current?.() ?? "");
    if (frame.getAttribute("src") !== address) frame.src = address;
    return () => window.removeEventListener("message", onMessage);
  }, [src, headerHeight]);

  return (
    <>
      {/* referrerPolicy lets the form recognise this website; without it some browsers never get its height. */}
      <iframe ref={ref} title={title} loading={eager ? undefined : "lazy"} referrerPolicy="strict-origin" height={className ? undefined : 720} className={className} style={{ width: "100%", border: 0, colorScheme: "light" }} />
      {noscript && <noscript>{noscript}</noscript>}
    </>
  );
}
