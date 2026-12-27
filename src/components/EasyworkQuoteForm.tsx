"use client";

import { track } from "@/lib/analytics";
import { EASYWORK_QUOTE_FORM, openingFromAddress } from "@/lib/easywork";
import { EasyworkForm } from "./EasyworkForm";

/** The sticky header at its tallest, on computers: 96px plus its border (77px on phones, src/components/Header.tsx). */
const HEADER_HEIGHT = 97;

/**
 * Swept's quote form in Easywork, counted like our own quote form: one generate_lead for each enquiry Easywork has
 * received, never for a failed or refused one. Easywork says only that an enquiry was received, so the event has no
 * cleaning type – and nothing about the person. `counted={false}` (the test page) sends no event.
 */
export function EasyworkQuoteForm({ location, onSent, counted = true }: { location: string; onSent?: () => void; counted?: boolean }) {
  return (
    <EasyworkForm
      src={EASYWORK_QUOTE_FORM}
      title="Request your free quote"
      headerHeight={HEADER_HEIGHT}
      opening={openingFromAddress}
      onSent={() => { if (counted) track("generate_lead", { lead_type: "quote", form_location: location }); onSent?.(); }}
    />
  );
}
