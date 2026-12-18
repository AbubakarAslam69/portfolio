import { useEffect, useRef, useState, type FormEvent } from "react";
import { PREFILL_EVENT, type Prefill } from "@/lib/contactPrefill";
import { site } from "@/data/site";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

type State = "idle" | "sending" | "sent" | "error";

const ICONS = {
  mail: ["M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "m3 7 9 6 9-6"],
  chat: ["M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"],
  github: [
    "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
    "M9 18c-4.51 2-5-2-7-2",
  ],
  linkedin: ["M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z", "M2 9h4v12H2z", "M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  file: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M8 13h8", "M8 17h5"],
  user: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 21a8 8 0 0 1 16 0"],
  note: ["M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4z", "M8 8h8", "M8 12h5"],
  send: ["M22 2 11 13", "M22 2 15 22l-4-9-9-4z"],
  copy: ["M9 9h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z", "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"],
  check: ["m5 12 5 5L20 7"],
} as const;

function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICONS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const iconBox = "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line-strong bg-elev text-accent transition-colors group-hover:border-accent";

function ContactLink({ href, icon, title, value, external }: { href: string; icon: keyof typeof ICONS; title: string; value: string; external?: boolean }) {
  return (
    <a href={href} data-cursor="person" className="group flex items-center gap-3" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className={iconBox}>
        <Icon name={icon} />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{title}</span>
        <span className="block break-all font-semibold text-ink group-hover:text-accent">{value}</span>
      </span>
    </a>
  );
}

const field =
  "w-full rounded-lg border border-line-strong bg-elev py-2.5 pl-10 pr-3 text-ink placeholder:text-muted focus:border-accent";
const fieldIcon = "pointer-events-none absolute left-3 text-muted";

export default function Contact() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [copied, setCopied] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is visible and selectable anyway */
    }
  }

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
      <Reveal>
        <div className="panel hud mt-10 grid overflow-hidden lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-6 border-b border-line bg-elev/40 p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <p className="label">Direct lines</p>
            <div className="space-y-4">
              <ContactLink href={`mailto:${site.email}`} icon="mail" title="Email" value={site.email} />
              {site.whatsapp && <ContactLink href={site.whatsapp} icon="chat" title="WhatsApp" value="Message me" external />}
              <ContactLink href={site.github} icon="github" title="GitHub" value="Code and projects" external />
              <ContactLink href={site.linkedin} icon="linkedin" title="LinkedIn" value="Connect with me" external />
              <ContactLink href={site.resume} icon="file" title="Resume" value="Download (PDF)" />
            </div>
            <div className="mt-auto space-y-4 border-t border-line pt-5">
              <button type="button" onClick={copyEmail} className="btn w-full justify-center">
                <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
                {copied ? "Email copied" : "Copy email address"}
              </button>
              {site.available && (
                <p className="flex items-center gap-3 font-mono text-sm text-ok">
                  <span className="status-dot" aria-hidden="true" />
                  Taking new projects
                </p>
              )}
            </div>
          </div>

          <form id="contact-form" onSubmit={onSubmit} className="space-y-4 p-6 sm:p-8" aria-label="Contact form" aria-busy={state === "sending"}>
            <div>
              <label htmlFor="name" className="label">Name</label>
              <div className="relative mt-2 flex items-center">
                <Icon name="user" className={`${fieldIcon} h-4 w-4`} />
                <input id="name" name="name" required autoComplete="name" className={field} />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <div className="relative mt-2 flex items-center">
                <Icon name="mail" className={`${fieldIcon} h-4 w-4`} />
                <input id="email" name="email" type="email" required autoComplete="email" className={field} />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="label">Project details</label>
              <div className="relative mt-2">
                <Icon name="note" className={`${fieldIcon} top-3 h-4 w-4`} />
                <textarea data-lenis-prevent ref={messageRef} id="message" name="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} data-cursor="handwriting" className={field} />
              </div>
            </div>
            {subject && <input type="hidden" name="_subject" value={subject} />}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send message"} <Icon name="send" className="h-4 w-4" />
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {state === "sent" && <span className="text-ok">Message sent.</span>}
              {state === "error" && (
                <span className="text-warn">
                  Something went wrong. Please email me directly at {site.email}.
                </span>
              )}
            </p>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
