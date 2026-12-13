"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { browserSupabase } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = browserSupabase();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/admin");
    });
  }, [router]);

  async function onLink(event: FormEvent) {
    event.preventDefault();
    const supabase = browserSupabase();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    setBusy(false);
    setSent(!error);
    setMessage(error ? error.message : "");
  }

  return (
    <div className="login">
      <div className="login-glow" aria-hidden="true" />
      <div className="login-card">
        <div className="login-head">
          <span className="site-mark" aria-hidden="true">
            SS
          </span>
          <div>
            <p className="login-kicker mono">Admin console</p>
            <h1>Sign in to edit</h1>
          </div>
        </div>

        {sent ? (
          <div className="login-sent" role="status">
            <span className="login-sent-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </span>
            <div>
              <strong>Check your inbox</strong>
              <p>
                We sent a one-time sign-in link to <b>{email}</b>. Open it on this device to continue.
              </p>
              <button type="button" className="login-link" onClick={() => setSent(false)}>
                Use a different email
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onLink} className="login-form">
            <p className="login-lead">Enter your email and we&apos;ll send a one-time link. No password needed.</p>
            {!isSupabaseConfigured() ? (
              <p className="login-error">
                Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                <code>.env.local</code> first.
              </p>
            ) : null}
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                required
                value={email}
                autoComplete="email"
                placeholder="you@example.com"
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <button className="btn login-submit" type="submit" disabled={busy || !isSupabaseConfigured() || !email}>
              {busy ? "Sending link…" : "Email me a sign-in link"}
            </button>
            {message ? <p className="login-error">{message}</p> : null}
          </form>
        )}

        <Link href="/" className="login-back mono">
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
