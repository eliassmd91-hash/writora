import Link from "next/link";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Checker", href: "/checker" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#footer" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-[#fff5b8]/10 bg-[#0b0c08]/75 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl sm:px-6 lg:px-7">
        <Link className="flex items-center gap-3" href="/">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
            W
          </span>
          <span className="text-xl font-black tracking-tight text-white">
            Writora
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-semibold text-[#d8cf9f] lg:flex">
          {navLinks.map((link) => (
            <Link
              className="transition hover:text-white"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            className="rounded-full border border-[#fff5b8]/10 px-5 py-2.5 text-sm font-bold text-[#d8cf9f] transition hover:border-[#fff5b8]/25 hover:bg-[#fff9df]/5 hover:text-white"
            href="/login"
          >
            Login
          </Link>
          <Link
            className="rounded-full bg-[#fff0a3] px-5 py-2.5 text-sm font-black text-[#151206] shadow-xl shadow-[#fff0a3]/10 transition hover:-translate-y-0.5 hover:bg-[#fff7c7]"
            href="/dashboard"
          >
            Dashboard
          </Link>
        </div>

        <details className="group relative md:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-2xl border border-[#fff5b8]/10 bg-[#fff9df]/5 text-white transition hover:bg-[#fff9df]/10 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:translate-y-2 group-open:rotate-45" />
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:opacity-0" />
              <span className="block h-0.5 w-5 rounded-full bg-current transition group-open:-translate-y-2 group-open:-rotate-45" />
            </span>
          </summary>

          <div className="absolute right-0 mt-3 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-[#fff5b8]/10 bg-[#0b0c08]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-2xl">
            <div className="grid gap-1 text-sm font-semibold text-[#d8cf9f]">
              {navLinks.map((link) => (
                <Link
                  className="rounded-2xl px-4 py-3 transition hover:bg-[#fff9df]/7 hover:text-white"
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-3 grid gap-2 border-t border-[#fff5b8]/10 pt-3">
              <Link
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#fff5b8]/10 px-4 text-sm font-bold text-[#d8cf9f] transition hover:bg-[#fff9df]/7 hover:text-white"
                href="/login"
              >
                Login
              </Link>
              <Link
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#fff0a3] px-4 text-sm font-black text-[#151206] transition hover:bg-[#fff7c7]"
                href="/dashboard"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
