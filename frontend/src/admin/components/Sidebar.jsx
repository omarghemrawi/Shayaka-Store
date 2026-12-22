import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Tags,
  ClipboardList,
  Users,
  Percent,
  Settings,
  X,
  ChevronDown,
} from "lucide-react";
import "./Sidebar.css";

const links = [
  ["Overview", LayoutDashboard, "/admin"],
  ["Products", ShoppingBag, "/admin/products"],
  ["Categories", Tags, "/admin/categories"],
  ["Orders", ClipboardList, "/admin/orders"],
  ["Customers", Users, "/admin/customers"],
  ["Discounts", Percent, "/admin/discounts"],
  ["Settings", Settings, "/admin/settings"],
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="sidebar-scrim"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <strong>shayaka</strong>
            <span>STORE ADMIN</span>
          </div>
          <button
            className="icon-btn close-menu"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>
        <div className="store-switch">
          <div className="store-avatar">S</div>
          <div>
            <b>Shayaka Store</b>
            <small>Online store</small>
          </div>
          <ChevronDown size={15} />
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav>
          {links.map(([label, Icon, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <b>Need a hand?</b>
            <p>Visit the help center for tips and guidance.</p>
            <span>Shayaka Store workspace</span>
          </div>
          <div className="admin-mini">
            <div className="avatar">OG</div>
            <div>
              <b>Store Admin</b>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
