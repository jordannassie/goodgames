"use client";

import { FormEvent, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { brand } from "@/config/brand";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { useRouter } from "next/navigation";

export function PartnerLoginForm() {
  const router = useRouter();
  const configured = Boolean(getSupabaseEnv());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!configured) return;
    setPending(true);
    setError("");
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setPending(false);
    if (signInError) {
      setError("Those credentials were not accepted.");
      return;
    }
    router.push("/partner");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-[440px] flex-col justify-center px-5 pt-24 pb-16">
      <Logo />
      <h1 className="font-display mt-8 text-4xl">Partner login</h1>
      <p className="mt-3 text-sm leading-6 text-white/60">
        Access is issued per organization. This sign-in does not create a player account and does not hold funds.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block">
          <Label className="mb-2 block">Email</Label>
          <Input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="block">
          <Label className="mb-2 block">Password</Label>
          <Input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        {error ? <p className="text-sm text-amber-200">{error}</p> : null}
        {!configured ? (
          <p className="text-sm leading-6 text-white/60">
            Authentication is not connected in this environment. Add the public Supabase URL and publishable key, then sign in with an invited partner user.
          </p>
        ) : null}
        <Button type="submit" disabled={!configured || pending} className="w-full">
          {pending ? "Signing in" : "Sign in"}
        </Button>
      </form>
      <p className="mt-6 text-sm text-white/50">
        Need access? Write to {brand.email}.
      </p>
    </main>
  );
}
