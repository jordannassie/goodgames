"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { brand } from "@/config/brand";
import { games } from "@/config/games";
import { inquirySchema } from "@/lib/inquiries";

const empty = {
  name: "",
  company: "",
  email: "",
  website: "",
  region: "",
  game: "",
  message: "",
  company_website_confirm: "",
};

export function InquiryForm({ presetGame = "" }: { presetGame?: string }) {
  const [values, setValues] = useState({ ...empty, game: presetGame });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "stored" | "error">("idle");
  const [message, setMessage] = useState("");

  function update(field: keyof typeof empty, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? "form");
        next[key] = issue.message;
      });
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    const body = (await response.json()) as { error?: string; stored?: boolean };
    if (!response.ok) {
      setStatus("error");
      setMessage(body.error ?? `Email ${brand.email} and we will follow up.`);
      return;
    }
    setStatus("stored");
    setMessage("Thank you. A member of the partnership desk will reply by email.");
    setValues({ ...empty, game: presetGame });
  }

  if (status === "stored") {
    return (
      <div className="rounded-[28px] bg-white/[0.03] p-8 ring-1 ring-white/10" role="status">
        <p className="font-display text-3xl">Inquiry received.</p>
        <p className="mt-3 text-sm leading-6 text-white/65">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] bg-white/[0.03] p-6 ring-1 ring-white/10 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <Input value={values.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required />
        </Field>
        <Field label="Company" error={errors.company}>
          <Input value={values.company} onChange={(event) => update("company", event.target.value)} autoComplete="organization" required />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" required />
        </Field>
        <Field label="Website" error={errors.website}>
          <Input value={values.website} onChange={(event) => update("website", event.target.value)} autoComplete="url" placeholder="https://" />
        </Field>
        <Field label="Operating region" error={errors.region}>
          <Input value={values.region} onChange={(event) => update("region", event.target.value)} required />
        </Field>
        <Field label="Game of interest" error={errors.game}>
          <select
            value={values.game}
            onChange={(event) => update("game", event.target.value)}
            className="h-11 w-full rounded-xl bg-white/5 px-3 text-sm text-white ring-1 ring-white/10 outline-none"
          >
            <option value="">Catalog overview</option>
            {games.map((game) => (
              <option key={game.slug} value={game.slug}>
                {game.title}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-4">
        <Field label="How can we help?" error={errors.message}>
          <Textarea value={values.message} onChange={(event) => update("message", event.target.value)} required />
        </Field>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company website confirm
          <input
            tabIndex={-1}
            autoComplete="off"
            value={values.company_website_confirm}
            onChange={(event) => update("company_website_confirm", event.target.value)}
          />
        </label>
      </div>
      {status === "error" ? <p className="mt-4 text-sm text-amber-200">{message}</p> : null}
      <Button type="submit" className="mt-6" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Request a conversation"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <Label className="mb-2 block">{label}</Label>
      {children}
      {error ? <span className="mt-1 block text-xs text-amber-200">{error}</span> : null}
    </label>
  );
}
