import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export interface StatsCardProps {
  label: string;
  value: string;
  detail?: string;
  trend?: string;
  icon: LucideIcon;
  accent?: "cyan" | "violet" | "emerald" | "amber";
}

const accentClasses = {
  cyan: "bg-cyan-300/10 text-cyan-200 ring-cyan-300/20",
  violet: "bg-violet-300/10 text-violet-200 ring-violet-300/20",
  emerald: "bg-emerald-300/10 text-emerald-200 ring-emerald-300/20",
  amber: "bg-amber-300/10 text-amber-200 ring-amber-300/20",
};

export function StatsCard({
  label,
  value,
  detail,
  trend,
  icon: Icon,
  accent = "cyan",
}: StatsCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-normal text-white">
            {value}
          </p>
        </div>

        <div
          className={cn(
            "grid size-10 place-items-center rounded-xl ring-1",
            accentClasses[accent]
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>

      {(trend || detail) && (
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          {detail && <p className="text-xs text-slate-500">{detail}</p>}
          {trend && (
            <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">
              {trend}
            </span>
          )}
        </div>
      )}
    </article>
  );
}
