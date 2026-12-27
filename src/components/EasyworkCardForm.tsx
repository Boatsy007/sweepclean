"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site, telHref } from "@/lib/site";
import { FRAME_HEIGHT, type FormKind } from "@/lib/easywork";
import { EasyworkForm } from "./EasyworkForm";

/** The sticky header at its tallest (src/components/Header.tsx), as in EasyworkQuoteForm. */
const HEADER_HEIGHT = 97;
/** How long a form on screen may say nothing before the way back to our own form is offered. */
const SILENT_MS = 8000;

/**
 * An Easywork form inside one of the website's own cards (hero and call back), see-through and as wide as the card's
 * padding allows. Nothing is added to what the visitor reads unless the form stays silent: then "Can't see the
 * form?" appears below it, and goes again if the form turns up after all.
 */
export function EasyworkCardForm({ src, title, form, eager, first, opening, onSent, onUseOwn, below }: {
  src: string;
  title: string;
  /** Which form it is: the room kept (FRAME_HEIGHT in src/lib/easywork.ts) and the outline shown until it is there. */
  form: FormKind;
  first?: string;
  eager?: boolean;
  opening: () => string;
  onSent: () => void;
  onUseOwn: () => void;
  /** A line of the website's own directly under the frame. */
  below?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [heard, setHeard] = useState(false);
  const [silent, setSilent] = useState(false);
  useEffect(() => {
    let timer: number | undefined;
    // The clock starts when the form is on screen: a lazy frame further down the page hasn't been asked for yet.
    const seen = new IntersectionObserver((entries) => {
      if (timer === undefined && entries.some((e) => e.isIntersecting)) timer = window.setTimeout(() => setSilent(true), SILENT_MS);
    });
    seen.observe(box.current!);
    return () => { seen.disconnect(); window.clearTimeout(timer); };
  }, []);
  const link = "font-semibold text-violet-ink underline underline-offset-2";
  return (
    <div ref={box} className="@container">
      <noscript>
        <style>{".easywork-frame,.easywork-outline{display:none}"}</style>
        <p className="text-center text-sm">
          This form needs JavaScript. Please call <a href={telHref(site.phone!)} className={link}>{site.phone}</a> or email <a href={`mailto:${site.email}`} className={link}>{site.email}</a>.
        </p>
      </noscript>
      <EasyworkForm
        src={src}
        title={title}
        headerHeight={HEADER_HEIGHT}
        eager={eager}
        className={`easywork-frame ${FRAME_HEIGHT[form]}`}
        outline={form}
        first={first}
        opening={opening}
        onHeard={() => setHeard(true)}
        onSent={onSent}
        noscript={null}
      />
      {below}
      {silent && !heard && (
        <p className="mt-2 text-center text-sm">
          Can&apos;t see the form? <button type="button" onClick={onUseOwn} className={link}>Use our simple form</button>
        </p>
      )}
    </div>
  );
}
