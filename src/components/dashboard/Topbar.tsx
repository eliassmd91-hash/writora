import { Bell, Menu, Search } from "lucide-react";

export interface TopbarProps {
  onMenuClick?: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3">
        <button
          type="button"
          aria-label="Open sidebar"
          className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08] hover:text-white lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="size-4" />
        </button>

        <div className="relative min-w-0 flex-1 md:max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search reports, documents, authors..."
            className="h-10 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-white/20 focus:border-cyan-300/50 focus:ring-4 focus:ring-cyan-300/10"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-100 sm:inline-flex">
            318 credits
          </span>

          <button
            type="button"
            aria-label="Notifications"
            className="relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <Bell className="size-4" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-cyan-300" />
          </button>

          <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-white to-slate-300 text-sm font-bold text-slate-950">
            WR
          </div>
        </div>
      </div>
    </header>
  );
}
