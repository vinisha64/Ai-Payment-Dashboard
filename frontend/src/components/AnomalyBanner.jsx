import { FiAlertTriangle, FiAlertOctagon } from "react-icons/fi";

export default function AnomalyBanner({ anomaly, merchant }) {
  if (!anomaly?.isAnomaly) return null;
  const isSevere = anomaly.riskScore >= 60;

  return (
    <div className={`anomaly-banner ${isSevere ? "" : "low"}`}>
      <span className="icon">{isSevere ? <FiAlertOctagon /> : <FiAlertTriangle />}</span>
      <div>
        <h4>
          {isSevere ? "High-risk transaction flagged" : "Unusual activity detected"} — {merchant || "Transaction"}
        </h4>
        <p>
          {anomaly.reason} · Risk score {anomaly.riskScore}/100 · Signal: {anomaly.category}
        </p>
      </div>
    </div>
  );
}
