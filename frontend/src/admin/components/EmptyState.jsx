import { Package } from "lucide-react";
import "./EmptyState.css";
export default function EmptyState({ message = "Nothing to display yet." }) {
  return (
    <div className="empty-state">
      <Package size={26} />
      <p>{message}</p>
    </div>
  );
}
