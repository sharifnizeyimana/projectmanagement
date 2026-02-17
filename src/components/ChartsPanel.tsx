import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type StageDatum = { name: string; value: number; color: string };

type ProgressDatum = {
  name: string;
  progress: number;
};

type TimelineDatum = {
  name: string;
  duration: number;
};

type ChartsPanelProps = {
  stageData: StageDatum[];
  progressData: ProgressDatum[];
  timelineData: TimelineDatum[];
  onExportCsv: () => void;
  onExportMilestonesCsv: () => void;
  onExportPdf: () => void;
  onExportExcel: () => void;
  showPdfExport: boolean;
  isLoading: boolean;
};

const tooltipStyle = {
  backgroundColor: "rgba(255,255,255,0.95)",
  border: "1px solid rgba(0,0,0,0.08)",
  borderRadius: 12,
  fontSize: 12,
};

export function ChartsPanel({
  stageData,
  progressData,
  timelineData,
  onExportCsv,
  onExportMilestonesCsv,
  onExportPdf,
  onExportExcel,
  showPdfExport,
  isLoading,
}: ChartsPanelProps) {
  return (
    <section className="mt-6 rounded-3xl border border-black/5 bg-white/25 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold">Insights</div>
          <div className="mt-1 text-sm text-black/50">Portfolio health and delivery signals.</div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className="rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white"
            onClick={onExportCsv}
            disabled={isLoading}
          >
            Export Projects CSV
          </button>
          <button
            className="rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white"
            onClick={onExportMilestonesCsv}
            disabled={isLoading}
          >
            Export Milestones CSV
          </button>
          <button
            className="rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white"
            onClick={onExportExcel}
            disabled={isLoading}
          >
            Export Excel
          </button>
          {showPdfExport ? (
            <button
              className="rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black"
              onClick={onExportPdf}
              disabled={isLoading}
            >
              Export PDF
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-black/5 bg-white/35 p-4">
          <div className="text-sm font-semibold">Stage distribution</div>
          <div className="mt-3 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stageData}
                  dataKey="value"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={4}
                >
                  {stageData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-black/60">
            {stageData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                {entry.name}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/35 p-4">
          <div className="text-sm font-semibold">Progress by project</div>
          <div className="mt-3 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData} barSize={18}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="progress" fill="rgba(0,0,0,0.7)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/35 p-4">
          <div className="text-sm font-semibold">Delivery duration (days)</div>
          <div className="mt-3 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  dataKey="duration"
                  stroke="rgba(15, 23, 42, 0.8)"
                  fill="rgba(15, 23, 42, 0.15)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
