import { scrollToId } from "@/lib/smoothScroll";

export const PREFILL_EVENT = "contact:prefill";

export type Prefill = { subject: string; message: string };

/** Scroll to the contact form and pre-fill it (used by "Request source access"). */
export function requestContact(p: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: p }));
  scrollToId("contact-form");
}
