"use client";

import Link from "next/link";
import type { ChangeEvent, DragEvent } from "react";
import { useEffect, useMemo, useState } from "react";

type Source = {
  title: string;
  url: string;
  match: number;
  risk: "Low" | "Medium" | "High";
  excerpt: string;
};

type Highlight = {
  label: string;
  text: string;
};

const sampleText =
  "Artificial intelligence writing tools are changing how students, editors, and marketing teams create content. These tools can speed up drafting, but every final document still needs a careful originality review before publication.\n\nA strong plagiarism checker should identify copied phrasing, weak citations, and passages that are too close to existing sources. It should also help writers improve clarity without removing their intended meaning.";

const sourcePool: Source[] = [
  {
    title: "Journal of Digital Learning",
    url: "digitallearning.example/ai-writing-review",
    match: 12,
    risk: "Medium",
    excerpt:
      "Several sentences closely resemble a published section about AI writing workflows in education.",
  },
  {
    title: "University Writing Center",
    url: "writingcenter.example/originality-guide",
    match: 8,
    risk: "Low",
    excerpt:
      "Common definition language appears without direct attribution in the second paragraph.",
  },
  {
    title: "Content Strategy Weekly",
    url: "contentweekly.example/editorial-review",
    match: 5,
    risk: "Low",
    excerpt:
      "The introduction uses similar phrasing to a public article about editorial review systems.",
  },
  {
    title: "Research Methods Archive",
    url: "methodsarchive.example/source-evaluation",
    match: 16,
    risk: "High",
    excerpt:
      "A full claim sequence appears structurally similar to a source evaluation checklist.",
  },
];

const recentScans = [
  ["Research draft", "87%", "2 min ago"],
  ["Landing page copy", "94%", "1 hour ago"],
  ["Student essay", "76%", "Yesterday"],
  ["Newsletter intro", "91%", "May 20"],
];

const riskStyles: Record<Source["risk"], string> = {
  Low: "bg-emerald-300/10 text-emerald-200 ring-emerald-300/20",
  Medium: "bg-[#fff0a3]/10 text-[#fff4b5] ring-[#fff0a3]/20",
  High: "bg-rose-400/10 text-rose-200 ring-rose-300/20",
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function generateScan(text: string) {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const seed = text.length + wordCount * 7;
  const plagiarismScore = clamp(8 + (seed % 24), 5, 37);
  const originalityScore = 100 - plagiarismScore;
  const sourceCount = clamp(Math.ceil(plagiarismScore / 8), 2, 4);
  const matchedSources = sourcePool.slice(0, sourceCount).map((source, index) => ({
    ...source,
    match: clamp(source.match + ((seed + index * 3) % 5), 4, 22),
  }));

  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 32);

  const highlights: Highlight[] = sentences.slice(0, 3).map((sentence, index) => ({
    label: index === 0 ? "Possible match" : index === 1 ? "Needs citation" : "Rewrite suggested",
    text: sentence,
  }));

  return {
    plagiarismScore,
    originalityScore,
    matchedSources,
    highlights:
      highlights.length > 0
        ? highlights
        : [
            {
              label: "Needs more content",
              text: "Paste a longer passage to generate sentence-level plagiarism highlights.",
            },
          ],
  };
}

export default function PlagiarismPage() {
  const [content, setContent] = useState(sampleText);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanResult, setScanResult] = useState(() => generateScan(sampleText));

  const wordCount = useMemo(
    () => content.trim().split(/\s+/).filter(Boolean).length,
    [content],
  );

  useEffect(() => {
    if (!isScanning) {
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 92) {
          return current;
        }

        return current + 7;
      });
    }, 120);

    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      setProgress(100);
      setScanResult(generateScan(content));
      window.setTimeout(() => {
        setIsScanning(false);
        setProgress(0);
      }, 450);
    }, 1800);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [content, isScanning]);

  function handleFile(selectedFile: File | undefined) {
    if (!selectedFile) {
      return;
    }

    setFile(selectedFile);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    handleFile(event.target.files?.[0]);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  }

  function handleScan() {
    if (isScanning) {
      return;
    }

    setIsScanning(true);
    setProgress(8);
  }

  return (
    <main className="min-h-screen bg-[#070806] text-[#fff9df]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-160px] top-[-140px] h-[440px] w-[440px] rounded-full bg-[#fff0a3]/10 blur-[110px]" />
        <div className="absolute right-[-140px] top-44 h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-[110px]" />
        <div className="absolute bottom-[-160px] left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[#fff7bf]/8 blur-[130px]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#fff5b8]/10 bg-[#070806]/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#fff0a3] text-lg font-black text-[#151206] shadow-lg shadow-[#fff0a3]/15">
              W
            </span>
            <span className="text-xl font-black tracking-tight text-white">
              Writora
            </span>
          </Link>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              className="rounded-full border border-[#fff5b8]/10 px-5 py-2.5 text-sm font-bold text-[#d8cf9f] transition hover:bg-[#fff9df]/7 hover:text-white"
              href="/dashboard"
            >
              Dashboard
            </Link>
            <Link
              className="rounded-full bg-[#fff0a3] px-5 py-2.5 text-sm font-black text-[#151206] transition hover:bg-[#fff7c7]"
              href="/signup"
            >
              Upgrade
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#fff4b5]">
                Plagiarism checker
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
                Scan content for originality, sources, and AI patterns.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#b5ad82] sm:text-base">
                Paste text or upload a document to generate a polished mock
                plagiarism report with matched sources and rewrite guidance.
              </p>
            </div>
            <div className="rounded-full border border-[#fff5b8]/10 bg-black/20 px-4 py-2 text-sm font-bold text-[#d8cf9f]">
              742 credits remaining
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="space-y-6">
            <section className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5 shadow-2xl shadow-black/10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-xl font-black text-white">
                    Content input
                  </h2>
                  <p className="mt-1 text-sm text-[#b5ad82]">
                    Paste up to 10,000 words or upload a PDF/DOCX document.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#fff5b8]/10 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#fff9df]/7">
                    Upload PDF/DOCX
                    <input
                      accept=".pdf,.docx,.txt"
                      className="sr-only"
                      onChange={handleFileChange}
                      type="file"
                    />
                  </label>
                  <button
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff0a3] px-5 py-3 text-sm font-black text-[#151206] shadow-xl shadow-[#fff0a3]/10 transition hover:-translate-y-0.5 hover:bg-[#fff7c7] disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isScanning || content.trim().length === 0}
                    onClick={handleScan}
                    type="button"
                  >
                    {isScanning ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-[#151206]/25 border-t-[#151206]" />
                    ) : null}
                    {isScanning ? "Scanning..." : "Scan plagiarism"}
                  </button>
                </div>
              </div>

              <label
                className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed px-5 py-8 text-center transition ${
                  isDragging
                    ? "border-[#fff0a3]/70 bg-[#fff0a3]/10"
                    : "border-[#fff5b8]/20 bg-black/20 hover:border-[#fff0a3]/45 hover:bg-[#fff9df]/5"
                }`}
                onDragLeave={() => setIsDragging(false)}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDrop={handleDrop}
              >
                <input
                  accept=".pdf,.docx,.txt"
                  className="sr-only"
                  onChange={handleFileChange}
                  type="file"
                />
                <span className="grid size-12 place-items-center rounded-2xl bg-[#fff0a3]/10 text-xl font-black text-[#fff4b5] transition duration-300">
                  +
                </span>
                <span className="mt-3 text-sm font-black text-white">
                  Drag and drop a document here
                </span>
                <span className="mt-1 text-sm text-[#b5ad82]">
                  PDF, DOCX, or TXT up to 25MB
                </span>
              </label>

              {file ? (
                <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-[#fff5b8]/10 bg-black/20 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-black text-white">{file.name}</p>
                    <p className="mt-1 text-xs font-semibold text-[#8f8762]">
                      {(file.size / 1024).toFixed(1)} KB selected for scan
                    </p>
                  </div>
                  <button
                    className="rounded-full border border-[#fff5b8]/10 px-4 py-2 text-sm font-bold text-[#d8cf9f] transition hover:bg-[#fff9df]/7 hover:text-white"
                    onClick={() => setFile(null)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              ) : null}

              <textarea
                className="mt-5 min-h-[28rem] w-full resize-none rounded-3xl border border-[#fff5b8]/10 bg-black/25 p-5 text-base leading-8 text-white outline-none transition placeholder:text-[#8f8762] focus:border-[#fff0a3]/50 focus:ring-4 focus:ring-[#fff0a3]/10"
                onChange={(event) => setContent(event.target.value)}
                placeholder="Paste your essay, article, report, or campaign draft here..."
                value={content}
              />

              <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-[#fff5b8]/10 bg-black/20 p-4 text-sm text-[#b5ad82] sm:flex-row sm:items-center sm:justify-between">
                <span>{wordCount} words ready to scan</span>
                <span>Mock scan time: 1.8 seconds</span>
              </div>

              {isScanning ? (
                <div className="mt-4 rounded-3xl border border-[#fff0a3]/20 bg-[#fff0a3]/10 p-4">
                  <div className="flex items-center justify-between gap-4 text-sm font-black text-[#fff4b5]">
                    <span>Scanning sources, citations, and AI signals</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#fff9df]/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#fff0a3] to-emerald-300 transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </section>

            <section className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5 shadow-2xl shadow-black/10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-black text-white">
                    Matched sources
                  </h2>
                  <p className="mt-1 text-sm text-[#b5ad82]">
                    Fake source matches generated from the current input.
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
                {scanResult.matchedSources.map((source) => (
                  <article
                    className="rounded-3xl border border-[#fff5b8]/10 bg-black/20 p-5 transition hover:-translate-y-0.5 hover:bg-[#fff9df]/5"
                    key={source.title}
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <h3 className="font-black text-white">
                          {source.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#8f8762]">
                          {source.url}
                        </p>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#b5ad82]">
                          {source.excerpt}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="rounded-full bg-[#fff9df]/7 px-3 py-1 text-xs font-black text-white">
                          {source.match}%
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

            <section className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-5 shadow-2xl shadow-black/10">
              <h2 className="text-xl font-black text-white">
                Highlighted results preview
              </h2>
              <p className="mt-1 text-sm text-[#b5ad82]">
                Generated sentence-level plagiarism warnings from your text.
              </p>

              <div className="mt-5 space-y-4">
                {scanResult.highlights.map((item) => (
                  <div
                    className="rounded-3xl border border-[#fff0a3]/20 bg-[#fff0a3]/10 p-5 transition hover:bg-[#fff0a3]/15"
                    key={item.text}
                  >
                    <span className="rounded-full bg-[#fff0a3] px-3 py-1 text-xs font-black text-[#151206]">
                      {item.label}
                    </span>
                    <p className="mt-4 text-sm leading-7 text-[#fff9df]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-[2rem] border border-[#fff0a3]/20 bg-[#fff0a3] p-6 text-[#151206] shadow-2xl shadow-[#fff0a3]/10">
              <p className="text-sm font-black uppercase tracking-[0.18em]">
                Plagiarism score
              </p>
              <div className="mt-6 flex items-end justify-between">
                <p className="text-6xl font-black tracking-tight">
                  {scanResult.plagiarismScore}%
                </p>
                <p className="pb-2 text-sm font-black">similarity</p>
              </div>
              <div className="mt-6 h-3 rounded-full bg-[#151206]/15">
                <div
                  className="h-3 rounded-full bg-[#151206] transition-all duration-500"
                  style={{ width: `${scanResult.plagiarismScore}%` }}
                />
              </div>
              <p className="mt-5 text-sm font-semibold leading-6">
                Frontend mock result based on text length and sentence
                structure. No backend scan has run yet.
              </p>
            </section>

            <section className="rounded-[2rem] border border-emerald-300/20 bg-emerald-300/10 p-6 shadow-2xl shadow-black/10">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-200">
                Originality
              </p>
              <div className="mt-5 flex items-end justify-between">
                <p className="text-5xl font-black text-white">
                  {scanResult.originalityScore}%
                </p>
                <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-black text-[#07110d]">
                  {scanResult.originalityScore >= 85 ? "Strong" : "Review"}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-emerald-100/80">
                Higher originality means fewer similarity patterns were found
                in this mock scan.
              </p>
            </section>

            <section className="rounded-[2rem] border border-violet-300/20 bg-violet-300/10 p-6 shadow-2xl shadow-black/10">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet-200">
                AI analysis summary
              </p>
              <h2 className="mt-4 text-2xl font-black text-white">
                Human-led draft with light AI patterns.
              </h2>
              <p className="mt-3 text-sm leading-6 text-violet-100/80">
                Sentence rhythm is varied, but the introduction contains broad
                phrasing common in AI-assisted drafts. Add specifics and cite
                external claims.
              </p>
            </section>

            <section className="rounded-[2rem] border border-[#fff5b8]/10 bg-[#fff9df]/5 p-6 shadow-2xl shadow-black/10">
              <h2 className="text-xl font-black text-white">Recent scans</h2>
              <div className="mt-5 space-y-3">
                {recentScans.map(([name, score, time]) => (
                  <div
                    className="rounded-2xl border border-[#fff5b8]/10 bg-black/20 p-4 transition hover:bg-[#fff9df]/5"
                    key={name}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-black text-white">{name}</p>
                      <span className="text-sm font-black text-[#fff4b5]">
                        {score}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#8f8762]">
                      {time}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
