"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validators";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Turnstile } from "@/components/contact/turnstile";
import { cn } from "@/lib/utils";

const subjects = ["Project enquiry", "Freelance work", "Full-time role", "Collaboration", "Just saying hi"];

const fieldIds: Partial<Record<keyof ContactInput, string>> = {
  name: "name",
  email: "email",
  subject: "subject",
  phone: "phone",
  message: "message",
  consent: "consent",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-start gap-1 text-[11px] leading-snug text-destructive">
      <AlertCircle className="mt-px size-3 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [subjectChoice, setSubjectChoice] = React.useState<string>("");
  const successHeading = React.useRef<HTMLHeadingElement>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      phone: "",
      message: "",
      consent: false,
      company: "",
    },
  });

  const errorCount = Object.keys(errors).length;

  React.useEffect(() => {
    setValue("subject", subjectChoice, { shouldValidate: subjectChoice !== "" });
  }, [subjectChoice, setValue]);

  React.useEffect(() => {
    if (sent) successHeading.current?.focus();
  }, [sent]);

  async function onSubmit(values: ContactInput) {
    setSent(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken }),
      });
      const data = (await res.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok) {
        let focused = false;
        if (data.fieldErrors) {
          for (const [field, message] of Object.entries(data.fieldErrors)) {
            if (field in fieldIds) {
              setError(field as keyof ContactInput, { type: "server", message });
              if (!focused) {
                focused = true;
                requestAnimationFrame(() => {
                  const element = document.getElementById(fieldIds[field as keyof ContactInput] ?? "");
                  element?.focus();
                });
              }
            }
          }
          toast.error("Please check the highlighted fields.");
        } else {
          toast.error(data.error || "Something went wrong. Try again in a moment.");
        }
        return;
      }

      setSent(true);
      reset();
      setSubjectChoice("");
      setTurnstileToken("");
      clearErrors();
      toast.success("Message sent", {
        description: "Thanks for writing. I'll get back to you soon.",
      });
    } catch {
      toast.error("Network error. Please try again, or email me directly.");
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-strong/15 text-brand">
          <Check className="size-6" aria-hidden />
        </span>
        <h2
          ref={successHeading}
          tabIndex={-1}
          className="mt-5 font-serif text-3xl outline-none"
        >
          Message received.
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for taking the time. I read every note personally and usually reply within a day or
          two.
        </p>
        <Button variant="outline" className="mt-6 rounded-full" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Tell me about it</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            A few sentences is plenty. The form takes about a minute.
          </p>
        </div>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          * required
        </span>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-destructive/35 bg-destructive/5 p-3 text-[11px] leading-relaxed text-destructive"
        >
          <p className="font-medium">Please check the form.</p>
          <p className="mt-0.5">
            {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}{" "}
            The details are shown next to each field.
          </p>
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">
            Name <span className="text-brand">*</span>
          </Label>
          <Input
            id="name"
            placeholder="Ada Lovelace"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">
            Email <span className="text-brand">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="ada@example.com"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label id="subject-label" htmlFor="subject">
          What&apos;s this about?
        </Label>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="subject-label">
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              aria-pressed={subjectChoice === subject}
              onClick={() => setSubjectChoice(subjectChoice === subject ? "" : subject)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[11px] transition-colors",
                subjectChoice === subject
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {subject}
            </button>
          ))}
        </div>
        <Input
          id="subject"
          placeholder="Or write your own subject"
          className="mt-1"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
        <FieldError id="subject-error" message={errors.subject?.message} />
      </div>

      <div className="mt-5 space-y-1.5">
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+977 …"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
        <FieldError id="phone-error" message={errors.phone?.message} />
      </div>

      <div className="mt-5 space-y-1.5">
        <Label htmlFor="message">
          Message <span className="text-brand">*</span>
        </Label>
        <Textarea
          id="message"
          rows={7}
          placeholder="A little context helps: what you're building, the timeline, and what a good outcome looks like…"
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        <FieldError id="message-error" message={errors.message?.message} />
      </div>

      {/* Honeypot — hidden from humans and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="mt-6">
        <Turnstile siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} onToken={setTurnstileToken} />
      </div>

      <div className="mt-6 space-y-1.5">
        <div className="flex items-start gap-2.5">
          <input
            id="consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 rounded border border-input accent-[var(--aqua)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            {...register("consent")}
          />
          <label htmlFor="consent" className="text-[11px] leading-relaxed text-muted-foreground">
            I have read the{" "}
            <Link href="/privacy" className="font-medium text-brand underline underline-offset-2 hover:text-brand/80">
              Privacy Policy
            </Link>{" "}
            and understand that my name, email, optional phone number and message will be stored so
            you can reply. See the{" "}
            <Link href="/cookies" className="font-medium text-brand underline underline-offset-2 hover:text-brand/80">
              Cookie Policy
            </Link>{" "}
            for the site&apos;s storage. <span className="text-brand">*</span>
          </label>
        </div>
        <FieldError id="consent-error" message={errors.consent?.message} />
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[10px] leading-relaxed text-muted-foreground">
          No newsletter, no resale. These details are only used to reply to this enquiry. Read the{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" variant="brand" disabled={isSubmitting} className="group shrink-0">
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send message
              <Send
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
