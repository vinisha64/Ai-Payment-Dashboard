import { useMemo, useState } from "react";
import { FiDownload, FiSearch } from "react-icons/fi";
import { useTransactions } from "../context/TransactionContext";
import TransactionItem from "../components/TransactionItem";

const TYPE_FILTERS = ["all", "credit", "debit"];

export default function Transactions() {
  const { transactions } = useTransactions();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [anomalyOnly, setAnomalyOnly] = useState(false);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        !search ||
        t.merchant?.toLowerCase().includes(search.toLowerCase()) ||
        t.category?.toLowerCase().includes(search.toLowerCase()) ||
        t.note?.toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === "all" || t.type === typeFilter;
      const matchesAnomaly = !anomalyOnly || t.anomaly?.isAnomaly;
      return matchesSearch && matchesType && matchesAnomaly;
    });
  }, [transactions, search, typeFilter, anomalyOnly]);

  const exportCSV = () => {
    const header = "Date,Type,Category,Merchant,Amount,Anomaly\n";
    const rows = filtered
      .map(
        (t) =>
          `${t.timestamp},${t.type},${t.category},"${t.merchant || ""}",${t.amount},${
            t.anomaly?.isAnomaly ? "Yes" : "No"
          }`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nimbus-transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Transactions</h1>
          <p>{transactions.length} total transactions</p>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV}>
          <FiDownload /> Export CSV
        </button>
      </div>

      <div className="toolbar">
        <div className="input-field" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FiSearch color="var(--text-muted)" />
          <input
            style={{ border: "none", background: "transparent", outline: "none", color: "inherit", width: "100%" }}
            placeholder="Search merchant, category, note..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {TYPE_FILTERS.map((f) => (
          <button
            key={f}
            className={`chip ${typeFilter === f ? "active" : ""}`}
            onClick={() => setTypeFilter(f)}
          >
            {f === "all" ? "All" : f === "credit" ? "Money In" : "Money Out"}
          </button>
        ))}
        <button
          className={`chip ${anomalyOnly ? "active" : ""}`}
          onClick={() => setAnomalyOnly((v) => !v)}
        >
          ⚠ Flagged only
        </button>
      </div>

      <div className="card panel">
        {filtered.length === 0 ? (
          <div className="empty-state">No transactions match your filters.</div>
        ) : (
          filtered.map((t) => <TransactionItem key={t.id} txn={t} />)
        )}
      </div>
    </div>
  );
}
