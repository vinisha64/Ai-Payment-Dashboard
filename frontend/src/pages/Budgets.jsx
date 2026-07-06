import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";
import { CATEGORIES } from "../utils/categories";

export default function Budgets() {
  const { budgets, setBudget, spendByCategory } = useTransactions();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState("");

  const startEdit = (category) => {
    setEditing(category);
    setDraft(budgets[category] || "");
  };

  const saveBudget = async (category) => {
    const limit = Number(draft);
    if (limit > 0) await setBudget(category, limit);
    setEditing(null);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Budgets</h1>
          <p>Set monthly limits per category and track how close you are to them.</p>
        </div>
      </div>

      <div className="card panel">
        {CATEGORIES.filter((c) => c !== "Salary" && c !== "Transfer").map((category) => {
          const spent = spendByCategory[category] || 0;
          const limit = budgets[category];
          const pct = limit ? Math.min(100, (spent / limit) * 100) : 0;
          const over = limit && spent > limit;

          return (
            <div className="budget-item" key={category}>
              <div className="budget-item-head">
                <span>{category}</span>
                {editing === category ? (
                  <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      className="input-field mono"
                      style={{ width: 100, padding: "4px 8px" }}
                      value={draft}
                      autoFocus
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && saveBudget(category)}
                    />
                    <button className="btn btn-primary" style={{ padding: "6px 12px" }} onClick={() => saveBudget(category)}>
                      Save
                    </button>
                  </span>
                ) : (
                  <span className="mono">
                    ₹{spent.toLocaleString("en-IN")} {limit ? `/ ₹${Number(limit).toLocaleString("en-IN")}` : ""}{" "}
                    <button
                      className="btn btn-ghost"
                      style={{ padding: "4px 10px", marginLeft: 8 }}
                      onClick={() => startEdit(category)}
                    >
                      {limit ? "Edit" : "Set limit"}
                    </button>
                  </span>
                )}
              </div>
              {limit && (
                <div className="budget-bar-track">
                  <div
                    className={`budget-bar-fill ${over ? "over" : ""}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
