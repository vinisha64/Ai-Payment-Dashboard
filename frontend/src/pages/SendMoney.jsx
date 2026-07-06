import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTransactions } from "../context/TransactionContext";
import { CATEGORIES } from "../utils/categories";
import Toast from "../components/Toast";

export default function SendMoney() {
  const { addTransaction, balance } = useTransactions();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [payee, setPayee] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  const handleSend = async () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setToast("Enter a valid amount");
      return;
    }
    if (!payee.trim()) {
      setToast("Enter a payee / UPI ID");
      return;
    }
    if (numAmount > balance) {
      setToast("Insufficient balance");
      return;
    }

    setBusy(true);
    try {
      await addTransaction({
        type: "debit",
        amount: numAmount,
        category,
        merchant: payee.trim(),
        note,
        method: "UPI",
      });
      setToast("Money sent successfully!");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      console.error(err);
      setToast("Failed to send money. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Send Money</h1>
          <p>Send to any UPI ID. Every transaction is scanned by Claude AI for anomalies.</p>
        </div>
      </div>

      <div className="card pay-card">
        <div className="field-group">
          <label className="label">Pay to (UPI ID / name)</label>
          <input
            className="input-field"
            placeholder="e.g. rahul@okhdfcbank"
            value={payee}
            onChange={(e) => setPayee(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label className="label">Amount</label>
          <div className="amount-input-wrap">
            <span>₹</span>
            <input
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div className="field-group">
          <label className="label">Category</label>
          <select
            className="input-field"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="label">Note (optional)</label>
          <input
            className="input-field"
            placeholder="e.g. Dinner split"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16 }}>
          Available balance: ₹{balance.toLocaleString("en-IN")}
        </p>

        <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleSend} disabled={busy}>
          {busy ? "Sending..." : "Send Money"}
        </button>
      </div>

      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
