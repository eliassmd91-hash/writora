"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Plagiarism Checker", href: "/checker", icon: ShieldCheck },
  { label: "Reports", href: "/dashboard#reports", icon: FileCheck2 },
  { label: "Billing", href: "/dashboard#billing", icon: CreditCard },
  { label: "Settings", href: "/dashboard#settings", icon: Settings },
];

export interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  className?: string;
}

export function Sidebar({ open = false, onClose, className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-screen w-72 flex-col border-r border-white/10 bg-slate-950/85 px-4 py-5 shadow-2xl shadow-black/30 backdrop-blur-2xl transition-transform duration-300 ease-out lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full",
        className
      )}
    >
      <div className="flex items-center justify-between px-2">
        <Link href="/" className="flex items-center gap-3" onClick={onClose}>
          <span className="grid size-10 place-items-center rounded-xl bg-white text-base font-bold text-slate-950 shadow-[0_0_32px_rgba(255,255,255,0.18)]">
            W
          </span>
          <span className="text-lg font-semibold tracking-normal text-white">
            Writora
          </span>
        </Link>

        <button
          type="button"
          aria-label="Close sidebar"
          className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08] hover:text-white lg:hidden"
          onClick={onClose}
        >
          <X className="size-4" />
        </button>
      </div>

      <nav className="mt-8 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = item.href.includes("#") ? false : pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition",
                "hover:bg-white/[0.06] hover:text-white",
                active &&
                  "bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.12)] hover:bg-slate-100 hover:text-slate-950"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
              {item.label === "Reports" && (
                <span
                  className={cn(
                    "ml-auto rounded-full px-2 py-0.5 text-xs",
                    active
                      ? "bg-slate-950/10 text-slate-700"
                      : "bg-cyan-300/10 text-cyan-200"
                  )}
                >
                  12
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-100">
            <BarChart3 className="size-4" />
            Pro workspace
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            318 credits left with advanced reports and team review history.
          </p>
        </div>
      </div>
    </aside>
  );
}
