import { Link } from "react-router-dom";
import { FiCreditCard, FiTrendingUp, FiTrendingDown, FiShield } from "react-icons/fi";
import { Doughnut } from "react-chartjs-2";
import { useAuth } from "../context/AuthContext";
import { useTransactions } from "../context/TransactionContext";
import StatCard from "../components/StatCard";
import TransactionItem from "../components/TransactionItem";
import AnomalyBanner from "../components/AnomalyBanner";
import { CATEGORY_COLORS } from "../utils/categories";

export default function Dashboard() {
  const { user } = useAuth();
  const { transactions, balance, totals, spendByCategory, anomalies } = useTransactions();

  const firstName = user?.displayName?.split(" ")[0] || "there";
  const recent = transactions.slice(0, 6);

  const categoryLabels = Object.keys(spendByCategory);
  const doughnutData = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryLabels.map((c) => spendByCategory[c]),
        backgroundColor: categoryLabels.map((c) => CATEGORY_COLORS[c] || "#6b7594"),
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Welcome back, {firstName} 👋</h1>
          <p>Here's what's happening with your money today.</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/add-money" className="btn btn-primary">
            + Add Money
          </Link>
          <Link to="/send-money" className="btn btn-ghost">
            Send Money
          </Link>
        </div>
      </div>

      {anomalies.slice(0, 1).map((a) => (
        <AnomalyBanner key={a.id} anomaly={a.anomaly} merchant={a.merchant || a.category} />
      ))}

      <div className="stat-grid">
        <StatCard
          icon={<FiCreditCard color="#00d9a3" />}
          iconBg="var(--mint-glow)"
          label="Current Balance"
          value={`₹${balance.toLocaleString("en-IN")}`}
        />
        <StatCard
          icon={<FiTrendingUp color="#1fe6b3" />}
          iconBg="var(--mint-glow)"
          label="Total Income"
          value={`₹${totals.income.toLocaleString("en-IN")}`}
          delta="Money in"
          deltaDirection="up"
        />
        <StatCard
          icon={<FiTrendingDown color="#ff5d73" />}
          iconBg="var(--coral-glow)"
          label="Total Spent"
          value={`₹${totals.expense.toLocaleString("en-IN")}`}
          delta="Money out"
          deltaDirection="down"
        />
        <StatCard
          icon={<FiShield color="#f5a623" />}
          iconBg="var(--amber-glow)"
          label="Anomalies Flagged"
          value={anomalies.length}
          delta={anomalies.length ? "Needs review" : "All clear"}
          deltaDirection={anomalies.length ? "down" : "up"}
        />
      </div>

      <div className="grid-2">
        <div className="card panel">
          <div className="panel-head">
            <h3>Recent Transactions</h3>
            <Link to="/transactions" className="link">
              View all
            </Link>
          </div>
          {recent.length === 0 ? (
            <div className="empty-state">
              No transactions yet. Add money to get started.
            </div>
          ) : (
            recent.map((t) => <TransactionItem key={t.id} txn={t} />)
          )}
        </div>

        <div className="card panel">
          <div className="panel-head">
            <h3>Spend by Category</h3>
          </div>
          {categoryLabels.length === 0 ? (
            <div className="empty-state">No spending data yet.</div>
          ) : (
            <>
              <Doughnut
                data={doughnutData}
                options={{
                  plugins: { legend: { display: false } },
                  cutout: "68%",
                }}
              />
              <div className="chart-legend">
                {categoryLabels.map((c) => (
                  <div className="item" key={c}>
                    <span className="swatch" style={{ background: CATEGORY_COLORS[c] }} />
                    {c}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
