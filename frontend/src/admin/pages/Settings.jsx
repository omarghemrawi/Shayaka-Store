import { useState } from "react";
import "./Settings.css";
export default function Settings({ notify }) {
  const [store, setStore] = useState({
    name: "Shayaka Store",
    email: "hello@shayaka.store",
    currency: "USD",
  });
  const [admin, setAdmin] = useState({
    name: "Store Admin",
    email: "admin@shayaka.store",
  });
  const update = (setter, key, value) =>
    setter((current) => ({ ...current, [key]: value }));
  return (
    <div className="settings-grid">
      <form
        className="panel settings-card"
        onSubmit={(event) => {
          event.preventDefault();
          notify("Store settings saved in this preview");
        }}
      >
        <h2>Store information</h2>
        <p>Basic details displayed across your store.</p>
        <label>
          Store name
          <input
            value={store.name}
            onChange={(event) => update(setStore, "name", event.target.value)}
          />
        </label>
        <label>
          Contact email
          <input
            type="email"
            value={store.email}
            onChange={(event) => update(setStore, "email", event.target.value)}
          />
        </label>
        <label>
          Currency
          <select
            value={store.currency}
            onChange={(event) =>
              update(setStore, "currency", event.target.value)
            }
          >
            <option>USD</option>
            <option>LBP</option>
          </select>
        </label>
        <button className="btn btn-primary">Save changes</button>
      </form>
      <form
        className="panel settings-card"
        onSubmit={(event) => {
          event.preventDefault();
          notify("Admin profile saved in this preview");
        }}
      >
        <h2>Admin profile</h2>
        <p>Manage your administrator details.</p>
        <div className="profile-preview">
          <div className="top-avatar big">OG</div>
          <div>
            <b>{admin.name}</b>
            <small>Administrator</small>
          </div>
        </div>
        <label>
          Full name
          <input
            value={admin.name}
            onChange={(event) => update(setAdmin, "name", event.target.value)}
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            value={admin.email}
            onChange={(event) => update(setAdmin, "email", event.target.value)}
          />
        </label>
        <button className="btn btn-light">Update profile</button>
      </form>
    </div>
  );
}
