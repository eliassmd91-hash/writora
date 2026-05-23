import {
  Activity,
  BadgeCheck,
  CreditCard,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Button } from "@/components/ui/Button";

const stats = [
  {
    label: "Reports Generated",
    value: "1,284",
    detail: "PDF exports and share links",
    trend: "+18.2%",
    icon: FileText,
    accent: "cyan" as const,
  },
  {
    label: "Credits Remaining",
    value: "318",
    detail: "Renews on June 1",
    trend: "Pro",
    icon: CreditCard,
    accent: "violet" as const,
  },
  {
    label: "Plagiarism Checks",
    value: "2,491",
    detail: "Across this workspace",
    trend: "+24.1%",
    icon: ShieldCheck,
    accent: "emerald" as const,
  },
  {
    label: "Subscription Plan",
    value: "Pro",
    detail: "Team reports enabled",
    trend: "Active",
    icon: BadgeCheck,
    accent: "amber" as const,
  },
];

const reports = [
  {
    document: "AI ethics research paper",
    owner: "Maya Chen",
    score: "96%",
    similarity: "4%",
    status: "Clean",
    date: "May 22, 2026",
  },
  {
    document: "Product launch landing page",
    owner: "Noah Patel",
    score: "89%",
    similarity: "11%",
    status: "Review",
    date: "May 21, 2026",
  },
  {
    document: "Quarterly newsletter draft",
    owner: "Ava Brooks",
    score: "92%",
    similarity: "8%",
    status: "Clean",
    date: "May 20, 2026",
  },
  {
    document: "Student submission batch",
    owner: "Liam Carter",
    score: "76%",
    similarity: "24%",
    status: "Flagged",
    date: "May 19, 2026",
  },
];

const activity = [
  "Maya exported an originality report",
  "Noah requested review on a landing page",
  "Ava resolved 3 citation gaps",
  "Liam created a new plagiarism check",
];

const statusClasses: Record<string, string> = {
  Clean: "bg-emerald-300/10 text-emerald-200 ring-emerald-300/20",
  Review: "bg-amber-300/10 text-amber-200 ring-amber-300/20",
  Flagged: "bg-rose-300/10 text-rose-200 ring-rose-300/20",
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-200">
                Workspace overview
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
                Originality dashboard
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
                Monitor report volume, scan credits, recent plagiarism checks,
                and team review activity from one focused Writora workspace.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary">Export reports</Button>
              <Button>New plagiarism check</Button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatsCard key={stat.label} {...stat} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_24rem]">
          <div
            id="reports"
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Recent reports
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Latest scans and originality decisions.
                </p>
              </div>
              <Button variant="secondary" className="h-10 px-4">
                View all
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-950/45 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Document</th>
                    <th className="px-5 py-4 font-semibold">Owner</th>
                    <th className="px-5 py-4 font-semibold">Originality</th>
                    <th className="px-5 py-4 font-semibold">Similarity</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {reports.map((report) => (
                    <tr
                      key={report.document}
                      className="text-slate-400 transition hover:bg-white/[0.035]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-white">
                          {report.document}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          Originality report
                        </p>
                      </td>
                      <td className="px-5 py-4">{report.owner}</td>
                      <td className="px-5 py-4 font-semibold text-white">
                        {report.score}
                      </td>
                      <td className="px-5 py-4">{report.similarity}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                            statusClasses[report.status]
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">{report.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                  <Activity className="size-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Activity
                  </h2>
                  <p className="text-sm text-slate-500">Today</p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {activity.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-2 size-2 rounded-full bg-cyan-300" />
                    <p className="text-sm leading-6 text-slate-400">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="billing"
              className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-5 backdrop-blur-xl"
            >
              <p className="text-sm font-semibold text-cyan-100">
                Pro subscription
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Advanced reports, citation insights, and team review tools are
                active for this workspace.
              </p>
            </section>
          </aside>
        </section>
      </div>
    </DashboardLayout>
  );
}
