import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import "./Categories.css";
const initialCategories = [
  { name: "Bags", count: 18 },
  { name: "Shoes", count: 24 },
  { name: "Outerwear", count: 12 },
  { name: "Pants", count: 16 },
  { name: "Accessories", count: 9 },
];
export default function Categories({ notify }) {
  const [items, setItems] = useState(initialCategories);
  const [value, setValue] = useState("");
  const addCategory = (event) => {
    event.preventDefault();
    const name = value.trim();
    if (
      !name ||
      items.some((item) => item.name.toLowerCase() === name.toLowerCase())
    )
      return;
    setItems((current) => [...current, { name, count: 0 }]);
    setValue("");
    notify("Category added");
  };
  const removeCategory = (name) => {
    if (!window.confirm(`Delete ${name} category?`)) return;
    setItems((current) => current.filter((item) => item.name !== name));
    notify("Category removed");
  };
  return (
    <div className="panel category-panel">
      <div className="panel-head">
        <div>
          <h2>Product categories</h2>
          <p>Organize the products in your store.</p>
        </div>
        <span className="result-count">{items.length} categories</span>
      </div>
      <form className="add-category" onSubmit={addCategory}>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="New category name"
          aria-label="New category name"
        />
        <button className="btn btn-primary">
          <Plus size={16} /> Add category
        </button>
      </form>
      {items.map((item) => (
        <div className="category-row" key={item.name}>
          <div className="category-symbol">{item.name[0].toUpperCase()}</div>
          <div>
            <b>{item.name}</b>
            <small>{item.count} products</small>
          </div>
          <button
            className="icon-btn"
            aria-label={`Delete ${item.name}`}
            onClick={() => removeCategory(item.name)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
