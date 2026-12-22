import "./StatusBadge.css";
export default function StatusBadge({ value }) {
  const className = String(value).toLowerCase().replaceAll(" ", "-");
  return <span className={`status ${className}`}>{value}</span>;
}
