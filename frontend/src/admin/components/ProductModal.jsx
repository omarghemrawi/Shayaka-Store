import { useState } from "react";
import { X } from "lucide-react";
import "./ProductModal.css";
const emptyProduct = {
  name: "",
  category: "Bags",
  price: "",
  stock: "",
  description: "",
  image: "",
};
export default function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(product ? { ...product } : emptyProduct);
  const change = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const submit = (event) => {
    event.preventDefault();
    const stock = Number(form.stock);
    onSave({
      ...form,
      price: Number(form.price),
      stock,
      status:
        stock === 0 ? "Out of stock" : stock < 10 ? "Low stock" : "Active",
    });
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <h2>{product ? "Edit product" : "Add a product"}</h2>
            <p>Fill in the product details below.</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X />
          </button>
        </div>
        <label>
          Product name
          <input
            name="name"
            required
            value={form.name}
            onChange={change}
            placeholder="e.g. Luna Shoulder Bag"
          />
        </label>
        <div className="form-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={change}>
              {["Bags", "Shoes", "Outerwear", "Pants", "Accessories"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Price (USD)
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={change}
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Stock quantity
            <input
              name="stock"
              type="number"
              min="0"
              required
              value={form.stock}
              onChange={change}
            />
          </label>
          <label>
            Image URL
            <input
              name="image"
              value={form.image}
              onChange={change}
              placeholder="https://..."
            />
          </label>
        </div>
        <label>
          Description
          <textarea
            name="description"
            rows="3"
            value={form.description || ""}
            onChange={change}
            placeholder="Describe this product..."
          />
        </label>
        <div className="modal-actions">
          <button type="button" className="btn btn-light" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={submit}>
            {product ? "Save changes" : "Add product"}
          </button>
        </div>
      </form>
    </div>
  );
}
