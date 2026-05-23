import Link from "next/link";

const matchedSources = [
  {
    source: "Journal of Digital Learning",
    match: "12%",
    excerpt:
      "Several sentences share close phrasing with a published study on AI-assisted academic writing.",
    risk: "Medium",
  },
  {
    source: "Content Strategy Weekly",
    match: "7%",
    excerpt:
      "The introduction mirrors a public article about originality workflows for editorial teams.",
    risk: "Low",
  },
  {
    source: "University Writing Center",
    match: "5%",
    excerpt:
      "One paragraph uses common definitions that should be cited or rewritten with more context.",
    risk: "Low",
  },
];

const reportItems = [
  ["Originality score", "86%"],
  ["Similarity detected", "14%"],
  ["Matched sources", "3"],
  ["Citation gaps", "2"],
];

const highlights = [
  "Rewrite the opening paragraph to reduce similarity with public source language.",
  "Add citations for the definition of AI-assisted writing tools.",
  "Review section three for repeated phrasing and generic transition sentences.",
];

const riskStyles: Record<string, string> = {
  Low: "bg-emerald-300/10 text-emerald-200 ring-emerald-300/20",
  Medium: "bg-[#fff0a3]/10 text-[#fff4b5] ring-[#fff0a3]/20",
  High: "bg-rose-400/10 text-rose-200 ring-rose-300/20",
};

export default function CheckerPage() {
  return (
    <main className="min-h-screen bg-[#070806] text-[#fff9df]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-160px] top-[-140px] h-[440px] w-[440px] rounded-full bg-[#fff0a3]/10 blur-[110px]" />
        <div className="absolute bottom-[-160px] right-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-[110px]" />
      </div>

      <header className="border-b border-[#fff5b8]/10 bg-[#0b0c08]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
              W
            </span>
            <span className="text-xl font-black tracking-tight text-white">
              Writora
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-sm font-bold text-[#d8cf9f] md:flex">
            <Link className="transition hover:text-white" href="/dashboard">
              Dashboard
            </Link>
            <Link className="transition hover:text-white" href="/login">
              Login
            </Link>
            <Link
              className="rounded-full bg-[#fff0a3] px-5 py-2.5 font-black text-[#151206] transition hover:bg-[#fff7c7]"
              href="/signup"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-5 rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#fff4b5]">
              Plagiarism checker
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              Scan your writing for originality.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#b5ad82] sm:text-base">
              Paste your text, upload a document, and preview a clean
              originality report before you publish or submit.
            </p>
          </div>
          <div className="rounded-full border border-[#fff5b8]/10 bg-black/20 px-4 py-2 text-sm font-bold text-[#d8cf9f]">
            742 credits remaining
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_24rem]">
          <section className="rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5 shadow-2xl shadow-black/10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-black text-white">
                  Document input
                </h2>
                <p className="mt-1 text-sm text-[#b5ad82]">
                  Paste up to 10,000 words or upload a document.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  className="rounded-full border border-[#fff5b8]/10 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#fff9df]/7"
                  type="button"
                >
                  Upload file
                </button>
                <button
                  className="rounded-full bg-[#fff0a3] px-5 py-3 text-sm font-black text-[#151206] shadow-xl shadow-[#fff0a3]/10 transition hover:-translate-y-0.5 hover:bg-[#fff7c7]"
                  type="button"
                >
                  Scan for plagiarism
                </button>
              </div>
            </div>

            <textarea
              className="mt-5 min-h-[26rem] w-full resize-none rounded-3xl border border-[#fff5b8]/10 bg-black/25 p-5 text-base leading-8 text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
              defaultValue={`Artificial intelligence writing tools are changing the way students, editors, and marketing teams create content. While these systems can help accelerate drafting, every final document still needs a careful originality review before publication.\n\nA strong plagiarism checker should identify copied phrasing, weak citations, and passages that are too close to existing sources. It should also help writers improve clarity without removing their intended meaning.`}
              placeholder="Paste your essay, article, report, or campaign draft here..."
            />

            <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-[#fff5b8]/10 bg-black/20 p-4 text-sm text-[#b5ad82] sm:flex-row sm:items-center sm:justify-between">
              <span>Supported formats: TXT, DOCX, PDF</span>
              <span>Estimated scan time: 42 seconds</span>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-3xl border border-[#fff0a3]/20 bg-[#fff0a3] p-6 text-[#151206] shadow-2xl shadow-[#fff0a3]/10">
              <p className="text-sm font-black uppercase tracking-[0.18em]">
                Plagiarism score
              </p>
              <div className="mt-6 flex items-end justify-between">
                <p className="text-6xl font-black tracking-tight">14%</p>
                <p className="pb-2 text-sm font-black">similarity</p>
              </div>
              <div className="mt-6 h-3 rounded-full bg-[#151206]/15">
                <div className="h-3 w-[14%] rounded-full bg-[#151206]" />
              </div>
              <p className="mt-5 text-sm font-semibold leading-6">
                Your draft is mostly original, with a few passages that need
                citations or light rewriting.
              </p>
            </section>

            <section className="rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/10">
              <h2 className="text-xl font-black text-white">Report summary</h2>
              <div className="mt-5 grid gap-3">
                {reportItems.map(([label, value]) => (
                  <div
                    className="flex items-center justify-between rounded-2xl border border-[#fff5b8]/10 bg-black/20 px-4 py-3"
                    key={label}
                  >
                    <span className="text-sm font-semibold text-[#b5ad82]">
                      {label}
                    </span>
                    <span className="text-sm font-black text-white">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_24rem]">
          <section className="rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5 shadow-2xl shadow-black/10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-black text-white">
                  Matched sources
                </h2>
                <p className="mt-1 text-sm text-[#b5ad82]">
                  Sources with similar wording or structure.
                </p>
              </div>
              <button
                className="rounded-full border border-[#fff5b8]/10 px-4 py-2 text-sm font-bold text-[#d8cf9f] transition hover:bg-[#fff9df]/7 hover:text-white"
                type="button"
              >
                Export matches
              </button>
            </div>

            <div className="mt-5 grid gap-4">
              {matchedSources.map((source) => (
                <article
                  className="rounded-3xl border border-[#fff5b8]/10 bg-black/20 p-5 transition hover:bg-[#fff9df]/5"
                  key={source.source}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-black text-white">
                        {source.source}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#b5ad82]">
                        {source.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#fff9df]/7 px-3 py-1 text-xs font-black text-white">
                        {source.match} match
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${
                          riskStyles[source.risk]
                        }`}
                      >
                        {source.risk}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/10">
            <h2 className="text-xl font-black text-white">Report preview</h2>
            <p className="mt-2 text-sm leading-6 text-[#b5ad82]">
              A polished summary you can export or share with reviewers.
            </p>

            <div className="mt-5 rounded-3xl border border-[#fff5b8]/10 bg-[#0d0e0a] p-5">
              <div className="flex items-center justify-between border-b border-[#fff5b8]/10 pb-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8f8762]">
                    Writora Report
                  </p>
                  <p className="mt-1 font-black text-white">
                    Draft originality scan
                  </p>
                </div>
                <span className="rounded-full bg-[#fff0a3] px-3 py-1 text-xs font-black text-[#151206]">
                  86% original
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {highlights.map((item) => (
                  <div className="flex gap-3" key={item}>
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#fff0a3]" />
                    <p className="text-sm leading-6 text-[#d8cf9f]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="mt-5 w-full rounded-full bg-[#fff0a3] px-5 py-3 text-sm font-black text-[#151206] transition hover:bg-[#fff7c7]"
              type="button"
            >
              Download full report
            </button>
          </section>
        </div>
      </section>
    </main>
  );
}
