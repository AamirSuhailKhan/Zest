"use client";

// ============================================================
// /reset-password — the form the password-reset email leads to.
//
// The emailed link lands on /auth/callback, which exchanges it for a
// session and 303s here. So on arrival the visitor either has a
// recovery session (show the form) or doesn't (the link was spent,
// expired, or opened in a browser without the PKCE verifier cookie —
// say so, with a way to request a new one). Bouncing to /login with
// no explanation was the locked-out experience issue #592 describes.
//
// Not gated by the middleware on purpose: the "expired" state must be
// reachable signed-out, and a signed-in visitor must not be redirected
// away from the very page they need.
// ============================================================

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { AuthScreen, InlineAlert } from "@/components/auth/auth-card-shell";
import { Skeleton } from "@/components/dashboard/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, KeyRound, MailX } from "lucide-react";

type Status = "checking" | "ready" | "expired" | "done";

export default function ResetPasswordPage() {
  const t = useTranslations("ResetPasswordPage");

  const [status, setStatus] = useState<Status>("checking");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function checkSession() {
      try {
        const supabase = createClient();
        // The callback wrote the session cookies server-side; the browser
        // client reads them here. No user → the link didn't yield a session.
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!cancelled) setStatus(user ? "ready" : "expired");
      } catch {
        if (!cancelled) setStatus("expired");
      }
    }
    void checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError(t("passwordsMismatch"));
      return;
    }
    // Same floor as /signup.
    if (password.length < 6) {
      setError(t("passwordTooShort"));
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      setSaving(false);

      if (error) {
        setError(error.message);
        return;
      }
      setStatus("done");
    } catch (err) {
      setSaving(false);
      setError(err instanceof Error ? err.message : "Unable to update password.");
    }
  };

  if (status === "checking") {
    return (
      <AuthScreen>
        <Card className="border-border bg-card shadow-soft-1">
          <CardHeader className="items-center text-center">
            <Skeleton className="mb-2 size-12 rounded-xl" />
            <Skeleton className="h-6 w-44" />
            <Skeleton className="mt-1 h-4 w-56" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <p className="text-center text-xs text-muted-foreground">
              {t("checking")}
            </p>
          </CardContent>
        </Card>
      </AuthScreen>
    );
  }

  if (status === "expired") {
    return (
      <AuthScreen>
        <Card className="border-border bg-card shadow-soft-1">
          <CardHeader className="items-center text-center">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <MailX className="h-6 w-6" aria-hidden="true" />
            </div>
            <CardTitle className="text-xl text-foreground">
              {t("expiredTitle")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("expiredDesc")}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Link href="/forgot-password">
              <Button className="h-11 sm:h-10 w-full">
                {t("requestNewLink")}
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="h-11 sm:h-10 w-full">
                {t("backToSignIn")}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </AuthScreen>
    );
  }

  if (status === "done") {
    return (
      <AuthScreen>
        <Card className="border-border bg-card shadow-soft-1">
          <CardHeader className="items-center text-center">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <CheckCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <CardTitle className="text-xl text-foreground">
              {t("successTitle")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t("successDesc")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="h-11 sm:h-10 w-full"
              onClick={() => {
                // Full-page navigation, like /login: the middleware
                // gating /dashboard must see the session cookies on a
                // fresh top-level request, which a soft router.push
                // can race (issue #365).
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- deliberate full reload so the auth cookies reach the middleware
                window.location.href = "/dashboard";
              }}
            >
              {t("continueToDashboard")}
            </Button>
          </CardContent>
        </Card>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen>
      <Card className="border-border bg-card shadow-soft-1">
        <CardHeader className="items-center text-center">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <KeyRound className="h-6 w-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-xl text-foreground">{t("title")}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {t("desc")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InlineAlert tone="error" message={error} />

            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="text-foreground">
                {t("passwordLabel")}
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder={t("passwordPlaceholder")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="min-h-11 sm:min-h-9"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="confirmPassword" className="text-foreground">
                {t("confirmPasswordLabel")}
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder={t("confirmPasswordPlaceholder")}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="min-h-11 sm:min-h-9"
              />
            </div>

            <Button
              type="submit"
              loading={saving}
              className="mt-2 h-11 sm:h-10 w-full"
            >
              {t("submit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthScreen>
  );
}
