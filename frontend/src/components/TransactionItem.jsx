import { FiArrowDownLeft, FiArrowUpRight, FiAlertTriangle } from "react-icons/fi";
import { categoryEmoji, CATEGORY_COLORS } from "../utils/categories";

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) +
    " · " +
    d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export default function TransactionItem({ txn }) {
  const isCredit = txn.type === "credit";
  const color = CATEGORY_COLORS[txn.category] || "#6b7594";

  return (
    <div className="txn-row">
      <div className="txn-left">
        <div className="txn-icon" style={{ background: `${color}22`, color }}>
          {categoryEmoji(txn.category)}
        </div>
        <div className="txn-info">
          <div className="txn-title">
            {txn.merchant || txn.category}
            {txn.anomaly?.isAnomaly && (
              <FiAlertTriangle
                style={{ color: "var(--coral-500)", marginLeft: 6, verticalAlign: "middle" }}
                title={txn.anomaly.reason}
              />
            )}
          </div>
          <div className="txn-meta">
            {txn.category} · {formatDate(txn.timestamp)}
          </div>
        </div>
      </div>
      <div className={`txn-amount ${isCredit ? "credit" : "debit"}`}>
        {isCredit ? <FiArrowDownLeft style={{ verticalAlign: "middle" }} /> : <FiArrowUpRight style={{ verticalAlign: "middle" }} />}{" "}
        {isCredit ? "+" : "-"}₹{Number(txn.amount).toLocaleString("en-IN")}
      </div>
    </div>
  );
}
