import { useEffect, useRef, useState, type FormEvent } from "react";
import { PREFILL_EVENT, type Prefill } from "@/lib/contactPrefill";
import { site } from "@/data/site";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-line-strong bg-elev px-3 py-2.5 text-ink placeholder:text-muted focus:border-accent";

export default function Contact() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // "Request source access" on a project pre-fills this form.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<Prefill>).detail;
      setSubject(detail.subject);
      setMessage(detail.message);
      setState("idle");
      setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot: bots fill this

    // No endpoint configured yet: fall back to the visitor's email app.
    if (!site.formEndpoint) {
      const mailSubject = encodeURIComponent(subject || `Project enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`);
      window.location.href = `mailto:${site.email}?subject=${mailSubject}&body=${body}`;
      return;
    }

    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
      setMessage("");
      setSubject("");
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="contact-title">
      <SectionHead
        id="contact-title"
        label="05 / Contact"
        title="Let's open a channel"
        intro="Tell me what you're trying to build. I usually reply within a day."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="panel hud h-full space-y-5 p-6 sm:p-8">
            <p className="label">Direct lines</p>
            <a href={`mailto:${site.email}`} data-cursor="person" className="block break-all font-display text-xl font-bold hover:text-accent">
              {site.email}
            </a>
            {site.whatsapp && (
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
                WhatsApp me <span aria-hidden="true">↗</span>
              </a>
            )}
            <ul className="flex flex-wrap gap-4 font-mono text-sm">
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" data-cursor="person" className="underline decoration-accent underline-offset-4">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="person" className="underline decoration-accent underline-offset-4">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.resume} className="underline decoration-accent underline-offset-4">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form id="contact-form" onSubmit={onSubmit} className="panel space-y-4 p-6 sm:p-8" aria-label="Contact form" aria-busy={state === "sending"}>
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" name="name" required autoComplete="name" className={`${field} mt-2`} />
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={`${field} mt-2`} />
            </div>
            <div>
              <label htmlFor="message" className="label">Project details</label>
              <textarea data-lenis-prevent ref={messageRef} id="message" name="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} data-cursor="handwriting" className={`${field} mt-2`} />
            </div>
            {subject && <input type="hidden" name="_subject" value={subject} />}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {state === "sent" && <span className="text-ok">Message sent. I'll be in touch soon.</span>}
              {state === "error" && (
                <span className="text-warn">
                  Something went wrong. Please email me directly at {site.email}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
