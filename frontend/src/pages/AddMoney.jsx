import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTransactions } from "../context/TransactionContext";
import { createOrder, verifyPayment, loadRazorpayScript } from "../api/payment";
import Toast from "../components/Toast";

const QUICK = [500, 1000, 2000, 5000];

export default function AddMoney() {
  const { user, getIdToken } = useAuth();
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  const handlePay = async () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setToast("Enter a valid amount");
      return;
    }

    setBusy(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setToast("Could not load Razorpay checkout. Check your connection.");
        setBusy(false);
        return;
      }

      const token = await getIdToken();
      const { order, key } = await createOrder(token, numAmount);

      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: "Nimbus Wallet",
        description: "Add money to your Nimbus wallet",
        order_id: order.id,
        prefill: {
          name: user?.displayName || "",
          email: user?.email || "",
        },
        theme: { color: "#00d9a3" },
        handler: async (response) => {
          try {
            const verifyToken = await getIdToken();
            const result = await verifyPayment(verifyToken, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (result.verified) {
              await addTransaction({
                type: "credit",
                amount: numAmount,
                category: "Transfer",
                merchant: "Razorpay Top-up",
                method: "UPI/Card",
                paymentId: response.razorpay_payment_id,
              });
              setToast("Money added successfully!");
              setTimeout(() => navigate("/"), 1200);
            } else {
              setToast("Payment verification failed. Contact support.");
            }
          } catch (err) {
            console.error(err);
            setToast("Something went wrong while verifying payment.");
          }
        },
        modal: {
          ondismiss: () => setBusy(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      setToast("Could not start payment. Check backend connection.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Add Money</h1>
          <p>Top up your wallet securely via Razorpay UPI or card.</p>
        </div>
      </div>

      <div className="card pay-card">
        <label className="label">Enter amount</label>
        <div className="amount-input-wrap">
          <span>₹</span>
          <input
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="quick-amounts">
          {QUICK.map((q) => (
            <button key={q} onClick={() => setAmount(String(q))}>
              +₹{q}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" style={{ width: "100%" }} onClick={handlePay} disabled={busy}>
          {busy ? "Processing..." : "Proceed to Pay"}
        </button>

        <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 14 }}>
          Test mode — use Razorpay test card 4111 1111 1111 1111, any future expiry & CVV, or any
          test UPI VPA like success@razorpay.
        </p>
      </div>

      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
