"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { AuthScreen, InlineAlert } from "@/components/auth/auth-card-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, CheckCircle, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const t = useTranslations("ForgotPasswordPage");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // The emailed link returns to /auth/callback, which exchanges it
    // for a recovery session and forwards to /reset-password (issue
    // #592). Supabase must allow this origin under Authentication →
    // URL Configuration → Redirect URLs, or it silently falls back to
    // its Site URL; see docs/auth-emails.md.
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
      });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setSuccess(true);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send reset link.");
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthScreen>
        <div>
          <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]">
            <CheckCircle className="size-5" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-[#0E1116]">
            {t("checkEmailTitle")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            {t.rich("checkEmailDesc", {
              email,
              strong: (chunks) => (
                <span className="font-semibold text-[#0E1116]">{chunks}</span>
              ),
            })}
          </p>
          <div className="mt-6">
            <Link href="/login">
              <Button
                variant="outline"
                className="h-11 w-full rounded-xl border-[#E2E6ED] bg-white text-sm font-semibold text-[#0E1116] hover:bg-[#F8FAFC]"
              >
                {t("backToSignIn")}
              </Button>
            </Link>
          </div>
        </div>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen>
      <div>
        <h1 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#0E1116] sm:text-[30px]">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-[#4B5563]">{t("desc")}</p>

        <form onSubmit={handleReset} className="mt-6 flex flex-col gap-4">
          <InlineAlert tone="error" message={error} />

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="text-xs font-semibold text-[#0E1116]">
              {t("emailLabel")}
            </Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <Input
                id="email"
                type="email"
                placeholder={t("emailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 rounded-xl border-[#E2E6ED] bg-white pl-10 text-sm text-[#0E1116] shadow-none placeholder:text-[#9CA3AF] focus-visible:border-[#38BDF8] focus-visible:ring-[#38BDF8]/30"
              />
            </div>
          </div>

          <Button
            type="submit"
            loading={loading}
            className="mt-1 h-11 w-full gap-2 rounded-xl bg-[#FACC15] text-sm font-semibold text-[#0E1116] shadow-[0_1px_2px_rgba(14,17,22,0.08)] hover:bg-[#EAB308]"
          >
            <span>{t("sendLink")}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </form>

        <Link
          href="/login"
          className="mt-6 flex min-h-10 items-center justify-center gap-2 rounded-md text-xs font-medium text-[#4B5563] hover:text-[#0E1116] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{t("backToSignIn")}</span>
        </Link>
      </div>
    </AuthScreen>
  );
}
