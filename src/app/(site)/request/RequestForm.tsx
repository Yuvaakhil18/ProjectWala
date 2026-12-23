"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Bento } from "@/components/ui/Bento";

type Errors = Partial<Record<"name" | "email" | "title" | "description", string>>;

type TurnstileWindow = Window & {
  turnstile?: {
    render: (element: HTMLElement, options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    }) => string;
    reset: (id: string) => void;
    remove: (id: string) => void;
  };
};

export function RequestForm({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const widgetElement = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>();
  const [scriptReady, setScriptReady] = useState(false);
  const [verificationToken, setVerificationToken] = useState("");
  const [verificationError, setVerificationError] = useState("");
  useEffect(() => {
    const turnstile = (window as TurnstileWindow).turnstile;
    if (!scriptReady || !turnstile || !widgetElement.current || !turnstileSiteKey) return;
    const id = turnstile.render(widgetElement.current, {
      sitekey: turnstileSiteKey,
      callback: token => { setVerificationToken(token); setVerificationError(""); },
      "expired-callback": () => setVerificationToken(""),
      "error-callback": () => { setVerificationToken(""); setVerificationError("Security verification could not load. Refresh the page and try again."); },
    });
    widgetId.current = id;
    return () => {
      turnstile.remove(id);
      widgetId.current = undefined;
    };
  }, [scriptReady, turnstileSiteKey]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const title = String(data.get("title") || "").trim();
    const description = String(data.get("description") || "").trim();
    if (name.length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (title.length < 3) e.title = "Give your project a short title.";
    if (description.length < 30) e.description = "Describe the project in at least 30 characters.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) return;
    if (!turnstileSiteKey || !verificationToken) {
      setStatus("error");
      setMessage(turnstileSiteKey ? "Please complete the security check before submitting." : "Online requests are temporarily unavailable. Please email projectwala45@gmail.com.");
      return;
    }
    data.set("cf-turnstile-response", verificationToken);

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({})) as { message?: string };
        const messages: Record<string, string> = {
          spam_check_failed: "The security check failed. Please complete it again and retry.",
          origin_mismatch: "Please refresh this page and try again.",
          "Please check your details.": "Please check your name, email, title and description.",
          "Email service is not configured.": "Online requests are temporarily unavailable. Please email projectwala45@gmail.com.",
        };
        setStatus("error");
        setMessage(messages[result.message || ""] || `We couldn’t send your request (error ${res.status}). Please try again or email projectwala45@gmail.com.`);
        return;
      }
      setStatus("sent");
      setMessage("Thanks. We’ll review your request and reply within two working days.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage("We couldn’t send your request. Please try again or email projectwala45@gmail.com.");
    } finally {
      setVerificationToken("");
      if (widgetId.current) (window as TurnstileWindow).turnstile?.reset(widgetId.current);
    }
  }

  const field = (name: keyof Errors) => errors[name] && <p className="mt-1.5 text-xs text-editorial-deep">{errors[name]}</p>;

  return (
    <>
    {turnstileSiteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setScriptReady(true)} onError={() => setVerificationError("Security verification could not load. Refresh the page and try again.")} />}
    <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-3" aria-label="Project request">
      <Bento className="md:col-span-2 grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name *</label><input id="name" name="name" className="input" autoComplete="name" />{field("name")}</div>
        <div><label className="label" htmlFor="email">Email *</label><input id="email" name="email" type="email" className="input" autoComplete="email" />{field("email")}</div>
        <div className="sm:col-span-2"><label className="label" htmlFor="title">Project title *</label><input id="title" name="title" className="input" />{field("title")}</div>
        <div><label className="label" htmlFor="domain">Domain</label>
          <select id="domain" name="domain" className="input"><option>Education</option><option>E-commerce</option><option>Healthcare</option><option>Business</option><option>Lifestyle</option><option>Other</option></select>
        </div>
        <div><label className="label" htmlFor="deadline">Deadline</label><input id="deadline" name="deadline" type="date" className="input" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="description">Description *</label><textarea id="description" name="description" rows={5} className="input" />{field("description")}</div>
        <div className="sm:col-span-2"><label className="label" htmlFor="features">Required features</label><textarea id="features" name="features" rows={3} className="input" placeholder="e.g. login, dashboard, file upload" /></div>
        <div><label className="label" htmlFor="technologies">Preferred technologies</label><input id="technologies" name="technologies" className="input" /></div>
        <div><label className="label" htmlFor="budget">Budget range</label>
          <select id="budget" name="budget" className="input"><option>Under ₹40,000</option><option>₹40,000–₹80,000</option><option>₹80,000–₹2,50,000</option><option>₹2,50,000+</option><option>Not sure yet</option></select>
        </div>
        <div><label className="label" htmlFor="assistance">Type of assistance</label>
          <select id="assistance" name="assistance" className="input"><option>Full development</option><option>Prototype</option><option>Consulting</option><option>Mentoring</option><option>Deployment help</option></select>
        </div>
        <div className="sm:col-span-2"><label className="label" htmlFor="notes">Additional information</label><textarea id="notes" name="notes" rows={3} className="input" /></div>
        {turnstileSiteKey && <div ref={widgetElement} className="sm:col-span-2" />}
        {verificationError && <p role="alert" className="sm:col-span-2 text-sm text-editorial-deep">{verificationError}</p>}
      </Bento>

      <div className="flex flex-col gap-5">
        <Bento solid className="flex flex-1 flex-col justify-between">
          <div>
            <p className="eyebrow !text-paper/75">What happens next</p>
            <ol className="mt-4 space-y-2 text-sm text-paper/90">
              <li>1. We review your request.</li>
              <li>2. We discuss scope privately.</li>
              <li>3. You receive a written quotation.</li>
            </ol>
          </div>
          <button type="submit" disabled={status === "sending"} className="mt-8 rounded-full bg-paper px-5 py-3 text-sm font-medium text-editorial disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Submit request"}
          </button>
        </Bento>
        {message && (
          <div role="status" className={`rounded-bento border p-4 text-sm ${status === "sent" ? "border-editorial bg-editorial-wash text-editorial-deep" : "border-line bg-paper text-ink"}`}>{message}</div>
        )}
      </div>
    </form>
    </>
  );
}
