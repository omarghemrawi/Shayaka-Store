import { Bell, Menu, Search } from "lucide-react";
import "./Topbar.css";
export default function Topbar({ title, query, onQueryChange, onMenuClick }) {
  return (
    <header className="topbar">
      <div className="top-left">
        <button
          className="icon-btn mobile-menu"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu />
        </button>
        <div className="crumb">
          Pages <span>/</span> <b>{title}</b>
        </div>
      </div>
      <div className="top-actions">
        <label className="searchbox">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search anything..."
            aria-label="Search"
          />
        </label>
        <button className="icon-btn notification" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>
        <div className="top-avatar">OG</div>
      </div>
    </header>
  );
}
