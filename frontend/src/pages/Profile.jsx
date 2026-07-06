import { useAuth } from "../context/AuthContext";
import { useTransactions } from "../context/TransactionContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const { transactions, balance, anomalies } = useTransactions();

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p>Your account details and activity summary.</p>
        </div>
      </div>

      <div className="card profile-hero">
        <img src={user?.photoURL || "https://api.dicebear.com/7.x/initials/svg?seed=U"} alt={user?.displayName} />
        <div>
          <h2>{user?.displayName}</h2>
          <p>{user?.email}</p>
        </div>
      </div>

      <div className="info-grid" style={{ marginBottom: 22 }}>
        <div className="card info-tile">
          <div className="label">Current Balance</div>
          <div className="value mono">₹{balance.toLocaleString("en-IN")}</div>
        </div>
        <div className="card info-tile">
          <div className="label">Total Transactions</div>
          <div className="value mono">{transactions.length}</div>
        </div>
        <div className="card info-tile">
          <div className="label">Anomalies Flagged</div>
          <div className="value mono">{anomalies.length}</div>
        </div>
        <div className="card info-tile">
          <div className="label">Account UID</div>
          <div className="value mono" style={{ fontSize: 11 }}>{user?.uid}</div>
        </div>
      </div>

      <button className="btn btn-danger" onClick={logout}>
        Sign Out
      </button>
    </div>
  );
}
