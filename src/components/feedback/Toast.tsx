"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  Info,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  onClose: (id: string) => void;
}

const variantStyles: Record<
  ToastVariant,
  { icon: React.ElementType; accent: string; ring: string }
> = {
  success: {
    icon: CheckCircle2,
    accent: "text-emerald-200",
    ring: "border-emerald-300/20 bg-emerald-300/[0.08]",
  },
  error: {
    icon: CircleAlert,
    accent: "text-rose-200",
    ring: "border-rose-300/20 bg-rose-300/[0.08]",
  },
  warning: {
    icon: AlertTriangle,
    accent: "text-amber-200",
    ring: "border-amber-300/20 bg-amber-300/[0.08]",
  },
  info: {
    icon: Info,
    accent: "text-cyan-200",
    ring: "border-cyan-300/20 bg-cyan-300/[0.08]",
  },
};

export function Toast({
  id,
  title,
  description,
  variant = "info",
  onClose,
}: ToastProps) {
  const config = variantStyles[variant];
  const Icon = config.icon;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-auto w-full max-w-sm overflow-hidden rounded-2xl border shadow-[0_24px_80px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl",
        "animate-[feedback-toast-in_220ms_ease-out]",
        "bg-slate-950/85",
        config.ring
      )}
    >
      <div className="flex gap-3 p-4">
        <div
          className={cn(
            "mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl ring-1",
            config.ring,
            config.accent
          )}
        >
          <Icon className="size-4" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white">{title}</p>
          {description && (
            <p className="mt-1 text-sm leading-6 text-slate-400">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-slate-500 transition hover:bg-white/[0.06] hover:text-white"
          onClick={() => onClose(id)}
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}

export interface ToastViewportProps {
  children: React.ReactNode;
}

export function ToastViewport({ children }: ToastViewportProps) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      aria-label="Notifications"
      className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 py-4 sm:justify-end sm:px-6 sm:py-6"
    >
      <div className="flex w-full max-w-sm flex-col gap-3">{children}</div>
    </div>,
    document.body
  );
}
