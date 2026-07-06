export default function Loader({ label = "Loading Nimbus..." }) {
  return (
    <div className="loader-wrap">
      <div className="spinner spin" />
      <span>{label}</span>
    </div>
  );
}
