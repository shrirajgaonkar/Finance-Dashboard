import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const PAGE_HEADINGS = {
  transactions: "Transactions Page",
  insights: "Insights Page",
};

const BALANCE_TREND_DATA = [
  { month: "Jan", balance: 1000 },
  { month: "Feb", balance: 2000 },
  { month: "Mar", balance: 1500 },
  { month: "Apr", balance: 3000 },
  { month: "May", balance: 4000 },
];

const SPENDING_BREAKDOWN_DATA = [
  { name: "Food", value: 1000 },
  { name: "Rent", value: 1500 },
  { name: "Shopping", value: 500 },
];

const SPENDING_BREAKDOWN_COLORS = ["#34d399", "#60a5fa", "#f59e0b"];

function SummaryCard({
  label,
  value,
  icon,
  valueClassName = "text-gray-900 dark:text-white",
}) {
  return (
    <div className="transform-gpu rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {label}
        </p>
        <span className="text-gray-400 dark:text-gray-500">{icon}</span>
      </div>
      <p
        className={`mt-2 text-3xl font-bold tracking-tight ${valueClassName} tabular-nums leading-tight`}
      >
        {value}
      </p>
    </div>
  );
}

function BalanceTrendCard({ isDark }) {
  const gridStroke = isDark ? "#374151" : "#e5e7eb";
  const tickFill = isDark ? "#9ca3af" : "#6b7280";
  const axisStroke = gridStroke;
  const lineStroke = isDark ? "#f3f4f6" : "#111827";
  const tooltipBg = isDark ? "#1f2937" : "#ffffff";
  const tooltipBorder = gridStroke;

  return (
    <div className="mt-8 transform-gpu rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
      <h2 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
        Balance Trend
      </h2>
      <div className="h-[300px] w-full min-w-0 p-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={BALANCE_TREND_DATA}
            margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis
              dataKey="month"
              tick={{ fill: tickFill, fontSize: 12 }}
              axisLine={{ stroke: axisStroke }}
              tickLine={{ stroke: axisStroke }}
            />
            <YAxis
              tick={{ fill: tickFill, fontSize: 12 }}
              axisLine={{ stroke: axisStroke }}
              tickLine={{ stroke: axisStroke }}
              tickFormatter={(v) => `₹${v}`}
              label={{
                value: "Balance",
                angle: -90,
                position: "insideLeft",
                style: { fill: tickFill, fontSize: 12 },
              }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "0.75rem",
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                boxShadow:
                  "0 8px 18px -10px rgb(0 0 0 / 0.25), 0 4px 10px -6px rgb(0 0 0 / 0.2)",
              }}
              labelStyle={{ color: tickFill }}
              formatter={(value) => [`₹${value}`, "Balance"]}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke={lineStroke}
              strokeWidth={2}
              dot={{ fill: lineStroke, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function SpendingBreakdownCard({ isDark }) {
  const tickFill = isDark ? "#9ca3af" : "#6b7280";
  const tooltipBg = isDark ? "#1f2937" : "#ffffff";
  const tooltipBorder = isDark ? "#374151" : "#e5e7eb";

  return (
    <div className="mt-8 transform-gpu rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/70">
      <h2 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
        Spending Breakdown
      </h2>
      <div className="h-[320px] w-full min-w-0 p-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={SPENDING_BREAKDOWN_DATA}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={95}
              label
            >
              {SPENDING_BREAKDOWN_DATA.map((entry, index) => (
                <Cell
                  key={`slice-${entry.name}`}
                  fill={
                    SPENDING_BREAKDOWN_COLORS[
                      index % SPENDING_BREAKDOWN_COLORS.length
                    ]
                  }
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "0.75rem",
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                boxShadow:
                  "0 8px 18px -10px rgb(0 0 0 / 0.25), 0 4px 10px -6px rgb(0 0 0 / 0.2)",
              }}
              labelStyle={{ color: tickFill }}
              formatter={(value) => [`₹${value}`, "Amount"]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function MainContent({ activePage, darkMode }) {
  const isDark = darkMode;

  return (
    <main className="flex-1 overflow-auto bg-transparent p-6 md:p-8 dark:text-white">
      <div className="mx-auto max-w-6xl">
        {activePage === "dashboard" && (
          <section aria-labelledby="dashboard-heading">
            <h1
              id="dashboard-heading"
              className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white"
            >
              Dashboard
            </h1>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <SummaryCard
                label="Total Balance"
                value="₹5000"
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M3 7h18v10H3z" />
                    <path d="M3 10h18" />
                    <circle cx="16" cy="14" r="1.5" />
                  </svg>
                }
              />
              <SummaryCard
                label="Total Income"
                value="₹8000"
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M12 3v18M7 8h6a3 3 0 1 1 0 6H9a3 3 0 1 0 0 6h8" strokeLinecap="round" />
                  </svg>
                }
                valueClassName="text-green-600 dark:text-green-400"
              />
              <SummaryCard
                label="Total Expenses"
                value="₹3000"
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M4 7h16M4 12h10M4 17h7" strokeLinecap="round" />
                  </svg>
                }
                valueClassName="text-red-600 dark:text-red-400"
              />
            </div>
            <BalanceTrendCard isDark={isDark} />
            <SpendingBreakdownCard isDark={isDark} />
          </section>
        )}

        {activePage === "transactions" && (
          <p className="text-base text-gray-600 dark:text-gray-400">
            {PAGE_HEADINGS.transactions}
          </p>
        )}

        {activePage === "insights" && (
          <p className="text-base text-gray-600 dark:text-gray-400">
            {PAGE_HEADINGS.insights}
          </p>
        )}
      </div>
    </main>
  );
}
