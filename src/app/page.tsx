import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { SectionTitle } from "@/components/ui/SectionTitle";

const features = [
  {
    title: "Originality intelligence",
    description:
      "Analyze drafts for similarity, attribution gaps, and repeated phrasing before content reaches review.",
  },
  {
    title: "Team-ready workflow",
    description:
      "Give editors, students, and reviewers a shared workspace for clean reports and decision history.",
  },
  {
    title: "Private document handling",
    description:
      "Keep sensitive manuscripts, essays, and brand work inside a focused review experience.",
  },
];

const metrics = [
  { value: "42s", label: "average scan" },
  { value: "99.7%", label: "uptime" },
  { value: "18M+", label: "documents checked" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#07111f_48%,#020617_100%)] text-white">
      <section className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-6 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
            Writora for modern content teams
          </div>

          <h1 className="text-balance text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            Ship confident writing with a sharper originality workflow.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-400">
            Writora gives writers, editors, and academic teams a calm SaaS
            workspace for plagiarism checks, citation review, and cleaner
            publishing decisions.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button>Start checking</Button>
            <Button variant="secondary">View demo</Button>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-3">
            {metrics.map((metric) => (
              <Card key={metric.label} className="p-4 sm:p-5">
                <p className="text-2xl font-semibold text-white">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{metric.label}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="relative overflow-hidden p-0">
          <div className="border-b border-white/10 px-5 py-4">
            <p className="text-sm font-medium text-slate-400">
              Originality report
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Research draft final.docx
            </h2>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-cyan-100">
                  Originality score
                </span>
                <span className="text-3xl font-semibold text-white">92%</span>
              </div>
              <div className="mt-5 h-2 rounded-full bg-slate-900">
                <div className="h-2 w-[92%] rounded-full bg-cyan-300" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {["Similarity: 8%", "Citation gaps: 3", "AI signals: Low", "Sources: 14"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3 text-sm font-medium text-slate-300"
                  >
                    {item}
                  </div>
                )
              )}
            </div>

            <form className="space-y-3">
              <Input
                label="Work email"
                placeholder="you@company.com"
                type="email"
                helperText="Get the early access report template."
              />
              <Button className="w-full" loading={false}>
                Join waitlist
              </Button>
            </form>
          </div>
        </Card>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-8">
        <SectionTitle
          align="center"
          title="Reusable components for a scalable SaaS interface"
          subtitle="A small UI foundation keeps Writora consistent while letting product screens evolve quickly."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} interactive>
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
