import { useState } from "react";
import { Plus } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import "./Discounts.css";
export default function Discounts({ notify }) {
  const [active, setActive] = useState(true);
  return (
    <div className="panel settings-card discounts-page">
      <div className="panel-head">
        <div>
          <h2>Discount campaigns</h2>
          <p>Create promotions to encourage customers to shop.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() =>
            notify("Discount creation will be connected to the backend")
          }
        >
          <Plus size={16} /> Create discount
        </button>
      </div>
      <div className="discount-card">
        <div className="discount-badge">20% OFF</div>
        <div className="discount-info">
          <b>Welcome offer</b>
          <p>20% off for first-time customers · Code: WELCOME20</p>
          <small>Created Nov 10, 2026 · No expiry date</small>
        </div>
        <label className="switch">
          <input
            type="checkbox"
            checked={active}
            onChange={(event) => setActive(event.target.checked)}
          />
          <span />
        </label>
        <StatusBadge value={active ? "Active" : "Inactive"} />
      </div>
      <div className="discount-card">
        <div className="discount-badge muted">15% OFF</div>
        <div className="discount-info">
          <b>Seasonal edit</b>
          <p>15% off selected products · Code: SEASON15</p>
          <small>Created Oct 20, 2026 · Ends Dec 01, 2026</small>
        </div>
        <StatusBadge value="Inactive" />
      </div>
    </div>
  );
}
