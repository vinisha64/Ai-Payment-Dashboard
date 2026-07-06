import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setBusy(true);
    setError("");
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="card login-card fade-in">
        <div className="login-logo">
          <span className="dot" />
          Nimbus
        </div>
        <h1>AI-Powered Payment Dashboard</h1>
        <p>Track spending, pay via UPI, and catch fraud before it costs you.</p>

        <button className="google-btn" onClick={handleLogin} disabled={busy}>
          <FcGoogle size={20} />
          {busy ? "Signing in..." : "Continue with Google"}
        </button>

        {error && (
          <p style={{ color: "var(--coral-500)", fontSize: 13, marginTop: 14 }}>{error}</p>
        )}

        <div className="login-features">
          <div>
            <strong>Real-time sync</strong>
            Firestore-backed transactions across devices
          </div>
          <div>
            <strong>Claude anomaly AI</strong>
            Flags unusual spend automatically
          </div>
          <div>
            <strong>UPI payments</strong>
            Razorpay checkout, test-mode ready
          </div>
        </div>
      </div>
    </div>
  );
}
