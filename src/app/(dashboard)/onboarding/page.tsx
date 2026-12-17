"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const { profile, account, accountStatus, canEditSettings, canManageMembers } = useAuth();

  const steps = [
    {
      id: "account",
      step: "01",
      title: "Verify account & workspace database",
      description:
        accountStatus === "ready"
          ? `Connected to ${account?.name ?? "your workspace"} cleanly.`
          : accountStatus === "schema_missing"
            ? "Database migrations need to be pushed before saving contacts or deals."
            : "Confirm your profile and workspace role are loaded cleanly.",
      done: accountStatus === "ready",
      href: accountStatus === "schema_missing" ? "/help#database-setup" : "/settings",
      cta: accountStatus === "schema_missing" ? "Open DB setup guide" : "Review profile",
      icon: Database,
    },
    {
      id: "demo",
      step: "02",
      title: "Explore the interactive product demo (optional)",
      description:
        "Walk through shared inbox replies, pipeline movement, and automations safely without needing live WhatsApp API credentials first.",
      done: false,
      href: "/demo",
      cta: "Try interactive demo",
      icon: PlayCircle,
    },
    {
      id: "whatsapp",
      step: "03",
      title: "Connect Meta WhatsApp Cloud API",
      description: canEditSettings
        ? "Enter your Phone Number ID, WABA ID, and verify webhook health inside Settings."
        : "Ask an account Admin or Owner to configure the WhatsApp Business connection.",
      done: false,
      href: "/settings?tab=whatsapp",
      cta: "Configure WhatsApp",
      icon: MessageCircle,
    },
    {
      id: "team",
      step: "04",
      title: "Invite sales & support teammates (optional)",
      description: canManageMembers
        ? "Generate scoped invite links with Owner, Admin, Agent, or Viewer roles."
        : "Team invites are managed by workspace Admins and Owners.",
      done: false,
      href: "/settings?tab=members",
      cta: "Invite team",
      icon: Users,
    },
    {
      id: "first-action",
      step: "05",
      title: "Create your first contact, pipeline stage, or optional AI draft",
      description:
        "Add contacts manually or via CSV import, set up sales stages, and optionally attach your own AI key.",
      done: false,
      href: "/contacts?new=1",
      cta: "Add first contact",
      icon: Bot,
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <Badge variant="default" className="mb-3 gap-1.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>Guided {BRAND.name} Workspace Setup</span>
          </Badge>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
            Complete the steps that match your stage—skip optional items like AI keys or team
            invites anytime and jump straight into your workspace.
          </p>
        </div>

        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
        >
          <span>Skip to dashboard</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="space-y-4">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className={cn(
                "flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center",
                s.done ? "border-status-good/30 bg-status-good/5" : "border-border bg-surface",
              )}
            >
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-xl",
                    s.done
                      ? "bg-status-good text-white"
                      : "bg-primary-soft text-primary",
                  )}
                >
                  {s.done ? (
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  ) : (
                    <Icon className="size-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">{s.step}</span>
                    <h2 className="text-sm font-semibold text-foreground">{s.title}</h2>
                  </div>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-text-secondary">
                    {s.description}
                  </p>
                </div>
              </div>

              <Link
                href={s.href}
                className={cn(
                  buttonVariants({ variant: s.done ? "outline" : "default", size: "sm" }),
                  "min-h-[40px] shrink-0 justify-center gap-1.5",
                )}
              >
                <span>{s.cta}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
