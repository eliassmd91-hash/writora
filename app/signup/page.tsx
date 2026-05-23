import Link from "next/link";

const socialProviders = ["Google", "GitHub"];

export default function SignupPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070806] text-[#fff9df]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-220px] h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[#fff0a3]/14 blur-[120px]" />
        <div className="absolute bottom-[-160px] left-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-[110px]" />
        <div className="absolute right-[-180px] top-52 h-[420px] w-[420px] rounded-full bg-[#fff7bf]/8 blur-[110px]" />
      </div>

      <section className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[0.94fr_1fr] lg:px-8">
        <div className="mx-auto w-full max-w-md lg:mx-0">
          <div className="mb-8 flex items-center justify-center lg:justify-start">
            <Link className="inline-flex items-center gap-3" href="/">
              <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
                W
              </span>
              <span className="text-xl font-black tracking-tight text-white">
                Writora
              </span>
            </Link>
          </div>

          <div className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#fff4b5]">
                Create account
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-[-0.035em] text-white">
                Start checking originality
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#b5ad82]">
                Create your Writora workspace for plagiarism reports, citation
                checks, and AI writing signals.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {socialProviders.map((provider) => (
                <button
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#fff5b8]/10 bg-[#fff9df]/5 px-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#fff9df]/10"
                  key={provider}
                  type="button"
                >
                  Sign up with {provider}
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
                  htmlFor="name"
                >
                  Full name
                </label>
                <input
                  className="mt-2 h-12 w-full rounded-2xl border border-[#fff5b8]/10 bg-black/25 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                  id="name"
                  name="name"
                  placeholder="Alex Morgan"
                  type="text"
                />
              </div>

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

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="text-sm font-bold text-[#d8cf9f]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    className="mt-2 h-12 w-full rounded-2xl border border-[#fff5b8]/10 bg-black/25 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                    id="password"
                    name="password"
                    placeholder="Create password"
                    type="password"
                  />
                </div>

                <div>
                  <label
                    className="text-sm font-bold text-[#d8cf9f]"
                    htmlFor="confirm-password"
                  >
                    Confirm password
                  </label>
                  <input
                    className="mt-2 h-12 w-full rounded-2xl border border-[#fff5b8]/10 bg-black/25 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                    id="confirm-password"
                    name="confirmPassword"
                    placeholder="Repeat password"
                    type="password"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold leading-6 text-[#b5ad82]">
                <input
                  className="mt-1 size-4 rounded border-[#fff5b8]/20 bg-black/25 accent-[#fff0a3]"
                  name="terms"
                  type="checkbox"
                />
                <span>
                  I agree to Writora&apos;s{" "}
                  <Link
                    className="font-black text-[#fff4b5] transition hover:text-white"
                    href="#"
                  >
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    className="font-black text-[#fff4b5] transition hover:text-white"
                    href="#"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                className="h-12 w-full rounded-full bg-[#fff0a3] px-5 text-sm font-black text-[#151206] shadow-xl shadow-[#fff0a3]/10 transition hover:-translate-y-0.5 hover:bg-[#fff7c7]"
                type="submit"
              >
                Create workspace
              </button>
            </form>

            <p className="mt-7 text-center text-sm font-semibold text-[#b5ad82]">
              Already have an account?{" "}
              <Link
                className="font-black text-[#fff4b5] transition hover:text-white"
                href="/login"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative rounded-[2.25rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[1.6rem] border border-[#fff5b8]/10 bg-[#0d0e0a]">
              <div className="border-b border-[#fff5b8]/10 bg-[#fff9df]/5 p-6">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#fff4b5]">
                  Workspace preview
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-white">
                  Your originality command center.
                </h2>
              </div>

              <div className="grid gap-4 p-6">
                {[
                  ["Deep scan", "Compare every draft against risk signals"],
                  ["Citation review", "Find missing attribution before review"],
                  ["Team reports", "Share polished originality summaries"],
                ].map(([title, description], index) => (
                  <div
                    className="rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5"
                    key={title}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-lg font-black text-white">{title}</p>
                        <p className="mt-1 text-sm text-[#b5ad82]">
                          {description}
                        </p>
                      </div>
                      <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3]/10 text-sm font-black text-[#fff4b5]">
                        0{index + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#d8cf9f]">
            Join writers, educators, and editorial teams using Writora to
            publish with confidence and keep every originality review organized.
          </p>
        </div>
      </section>
    </main>
  );
}
