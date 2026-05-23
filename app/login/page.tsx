import Link from "next/link";

const socialProviders = ["Google", "GitHub"];

export default function LoginPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070806] text-[#fff9df]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-220px] h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[#fff0a3]/14 blur-[120px]" />
        <div className="absolute bottom-[-160px] right-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-[110px]" />
      </div>

      <section className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[1fr_0.92fr] lg:px-8">
        <div className="hidden lg:block">
          <Link className="inline-flex items-center gap-3" href="/">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
              W
            </span>
            <span className="text-2xl font-black tracking-tight text-white">
              Writora
            </span>
          </Link>

          <div className="mt-20 max-w-xl">
            <p className="mb-5 inline-flex rounded-full border border-[#fff5b8]/10 bg-[#fff9df]/5 px-4 py-2 text-sm font-bold text-[#fff4b5]">
              Premium originality workspace
            </p>
            <h1 className="text-6xl font-black tracking-[-0.055em] text-white">
              Check, review, and ship trusted writing.
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#d8cf9f]">
              Sign in to run plagiarism scans, manage reports, monitor credits,
              and keep every draft moving through a clean review workflow.
            </p>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-[#fff5b8]/10 pt-6">
            {[
              ["18M+", "docs checked"],
              ["42s", "avg scan"],
              ["99.7%", "uptime"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="mt-1 text-sm text-[#b5ad82]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-center lg:hidden">
            <Link className="inline-flex items-center gap-3" href="/">
              <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206]">
                W
              </span>
              <span className="text-xl font-black text-white">Writora</span>
            </Link>
          </div>

          <div className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#fff4b5]">
                Welcome back
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-white">
                Log in to Writora
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#b5ad82]">
                Access your plagiarism reports and originality dashboard.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {socialProviders.map((provider) => (
                <button
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#fff5b8]/10 bg-[#fff9df]/5 px-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#fff9df]/10"
                  key={provider}
                  type="button"
                >
                  Continue with {provider}
                </button>
              ))}
            </div>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#fff5b8]/10" />
              <span className="text-xs font-black uppercase tracking-[0.18em] text-[#8f8762]">
                or
              </span>
              <div className="h-px flex-1 bg-[#fff5b8]/10" />
            </div>

            <form className="space-y-5">
              <div>
                <label
                  className="text-sm font-bold text-[#d8cf9f]"
                  htmlFor="email"
                >
                  Email address
                </label>
                <input
                  className="mt-2 h-12 w-full rounded-2xl border border-[#fff5b8]/10 bg-black/25 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                  id="email"
                  name="email"
                  placeholder="you@company.com"
                  type="email"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <label
                    className="text-sm font-bold text-[#d8cf9f]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <Link
                    className="text-sm font-bold text-[#fff4b5] transition hover:text-white"
                    href="#"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  className="mt-2 h-12 w-full rounded-2xl border border-[#fff5b8]/10 bg-black/25 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  type="password"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-[#b5ad82]">
                  <input
                    className="size-4 rounded border-[#fff5b8]/20 bg-black/25 accent-[#fff0a3]"
                    name="remember"
                    type="checkbox"
                  />
                  Remember me
                </label>
              </div>

              <button
                className="h-12 w-full rounded-full bg-[#fff0a3] px-5 text-sm font-black text-[#151206] shadow-xl shadow-[#fff0a3]/10 transition hover:-translate-y-0.5 hover:bg-[#fff7c7]"
                type="submit"
              >
                Log in
              </button>
            </form>

            <p className="mt-7 text-center text-sm font-semibold text-[#b5ad82]">
              New to Writora?{" "}
              <Link
                className="font-black text-[#fff4b5] transition hover:text-white"
                href="#"
              >
                Create an account
              </Link>
            </p>
          </div>

          <p className="mt-6 text-center text-xs leading-6 text-[#8f8762]">
            By continuing, you agree to Writora&apos;s Terms and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
