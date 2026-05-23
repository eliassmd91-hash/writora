"use client";

import Link from "next/link";
import { useState } from "react";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const navigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Checker", href: "/checker" },
  { label: "Reports", href: "/dashboard#reports" },
  { label: "Team", href: "/dashboard#team" },
  { label: "Billing", href: "/dashboard#billing" },
  { label: "Settings", href: "/dashboard#settings" },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070806] text-[#fff9df]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-160px] top-[-140px] h-[440px] w-[440px] rounded-full bg-[#fff0a3]/10 blur-[110px]" />
        <div className="absolute bottom-[-160px] right-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-[110px]" />
      </div>

      {isSidebarOpen ? (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          type="button"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-[#fff5b8]/10 bg-[#0b0c08]/95 px-5 py-5 shadow-2xl shadow-black/40 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            className="flex items-center gap-3"
            href="/"
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
              W
            </span>
            <span className="text-xl font-black tracking-tight text-white">
              Writora
            </span>
          </Link>

          <button
            aria-label="Close sidebar"
            className="grid size-10 place-items-center rounded-2xl border border-[#fff5b8]/10 bg-[#fff9df]/5 text-white lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
            type="button"
          >
            <span className="text-xl leading-none">x</span>
          </button>
        </div>

        <nav className="mt-10 space-y-2">
          {navigation.map((item, index) => (
            <Link
              className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition ${
                index === 0
                  ? "bg-[#fff0a3] text-[#151206]"
                  : "text-[#d8cf9f] hover:bg-[#fff9df]/7 hover:text-white"
              }`}
              href={item.href}
              key={item.label}
              onClick={() => setIsSidebarOpen(false)}
            >
              {item.label}
              {item.label === "Reports" ? (
                <span className="rounded-full bg-[#fff0a3]/10 px-2 py-0.5 text-xs text-[#fff4b5]">
                  12
                </span>
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="mt-10 rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-4">
          <p className="text-sm font-black text-white">Pro workspace</p>
          <p className="mt-2 text-sm leading-6 text-[#b5ad82]">
            Advanced plagiarism reports, team reviews, and originality history.
          </p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-[#fff5b8]/10 bg-[#070806]/75 px-5 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <button
              aria-label="Open sidebar"
              className="grid size-11 place-items-center rounded-2xl border border-[#fff5b8]/10 bg-[#fff9df]/5 text-white lg:hidden"
              onClick={() => setIsSidebarOpen(true)}
              type="button"
            >
              <span className="flex flex-col gap-1.5">
                <span className="h-0.5 w-5 rounded-full bg-current" />
                <span className="h-0.5 w-5 rounded-full bg-current" />
                <span className="h-0.5 w-5 rounded-full bg-current" />
              </span>
            </button>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#fff4b5]">
                Workspace
              </p>
              <h1 className="mt-1 text-xl font-black tracking-[-0.025em] text-white sm:text-2xl">
                Writora Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <Link
                className="hidden rounded-full border border-[#fff5b8]/10 px-4 py-2.5 text-sm font-bold text-[#d8cf9f] transition hover:bg-[#fff9df]/7 hover:text-white sm:inline-flex"
                href="/checker"
              >
                New scan
              </Link>
              <div className="grid size-11 place-items-center rounded-2xl bg-[#fff0a3] text-sm font-black text-[#151206]">
                WR
              </div>
            </div>
          </div>
        </header>

        <main className="px-5 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
