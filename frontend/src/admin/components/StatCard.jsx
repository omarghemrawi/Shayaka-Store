import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import "./StatCard.css";
export default function StatCard({
  Icon,
  label,
  value,
  change,
  up = true,
  note = "vs. last month",
}) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon">
          <Icon size={17} />
        </div>
      </div>
      <strong>{value}</strong>
      <div className="stat-bottom">
        <span className={up ? "positive" : "negative"}>
          {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
        <small>{note}</small>
      </div>
    </article>
  );
}
