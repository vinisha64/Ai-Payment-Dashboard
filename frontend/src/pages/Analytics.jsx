import { useMemo } from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import { useTransactions } from "../context/TransactionContext";
import { CATEGORY_COLORS } from "../utils/categories";

function lastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export default function Analytics() {
  const { transactions, spendByCategory, totals } = useTransactions();

  const days = useMemo(() => lastNDays(14), []);

  const dailySpend = useMemo(() => {
    const map = Object.fromEntries(days.map((d) => [d, 0]));
    transactions
      .filter((t) => t.type === "debit")
      .forEach((t) => {
        const d = t.timestamp?.slice(0, 10);
        if (d in map) map[d] += Number(t.amount);
      });
    return days.map((d) => map[d]);
  }, [transactions, days]);

  const lineData = {
    labels: days.map((d) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })),
    datasets: [
      {
        label: "Daily spend (₹)",
        data: dailySpend,
        borderColor: "#00d9a3",
        backgroundColor: "rgba(0,217,163,0.15)",
        fill: true,
        tension: 0.35,
        pointRadius: 2,
      },
    ],
  };

  const barData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [totals.income, totals.expense],
        backgroundColor: ["#1fe6b3", "#ff5d73"],
        borderRadius: 8,
      },
    ],
  };

  const categoryLabels = Object.keys(spendByCategory);
  const pieData = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryLabels.map((c) => spendByCategory[c]),
        backgroundColor: categoryLabels.map((c) => CATEGORY_COLORS[c] || "#6b7594"),
        borderWidth: 0,
      },
    ],
  };

  const chartTextColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--text-secondary")
    .trim() || "#9aa6c4";

  const commonOptions = {
    plugins: { legend: { labels: { color: chartTextColor } } },
    scales: {
      x: { ticks: { color: chartTextColor }, grid: { color: "rgba(255,255,255,0.05)" } },
      y: { ticks: { color: chartTextColor }, grid: { color: "rgba(255,255,255,0.05)" } },
    },
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>A closer look at your spending patterns over the last 14 days.</p>
        </div>
      </div>

      <div className="card chart-panel" style={{ marginBottom: 20 }}>
        <div className="panel-head">
          <h3>Spending Trend</h3>
        </div>
        {transactions.length === 0 ? (
          <div className="empty-state">No data yet — add a transaction to see trends.</div>
        ) : (
          <Line data={lineData} options={commonOptions} />
        )}
      </div>

      <div className="grid-2">
        <div className="card chart-panel">
          <div className="panel-head">
            <h3>Income vs Expense</h3>
          </div>
          <Bar
            data={barData}
            options={{ ...commonOptions, plugins: { legend: { display: false } } }}
          />
        </div>

        <div className="card chart-panel">
          <div className="panel-head">
            <h3>Category Breakdown</h3>
          </div>
          {categoryLabels.length === 0 ? (
            <div className="empty-state">No spending data yet.</div>
          ) : (
            <Pie data={pieData} options={{ plugins: { legend: { labels: { color: chartTextColor } } } }} />
          )}
        </div>
      </div>
    </div>
  );
}
