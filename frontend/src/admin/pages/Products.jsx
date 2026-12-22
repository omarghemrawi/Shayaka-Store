import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, SlidersHorizontal } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import "./Products.css";

export default function Products({ products, query, onAdd, onEdit, onDelete }) {
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All");
  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "All categories" || product.category === category) &&
          (status === "All" ||
            (status === "Low stock"
              ? product.stock > 0 && product.stock < 10
              : status === "Active"
                ? product.status === "Active"
                : product.stock === 0)) &&
          `${product.name} ${product.id}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [products, category, status, query],
  );
  return (
    <>
      <div className="toolbar">
        <div className="toolbar-left">
          <label className="select-wrap">
            <SlidersHorizontal size={16} />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>All categories</option>
              {["Bags", "Shoes", "Outerwear", "Pants", "Accessories"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <select
            className="filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option>All</option>
            <option>Active</option>
            <option>Low stock</option>
            <option>Out of stock</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={16} /> Add product
        </button>
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-cell">
                      <img src={product.image} alt="" />
                      <b>{product.name}</b>
                    </div>
                  </td>
                  <td>{product.id}</td>
                  <td>{product.category}</td>
                  <td className="strong-cell">
                    ${Number(product.price).toFixed(2)}
                  </td>
                  <td>{product.stock}</td>
                  <td>
                    <StatusBadge value={product.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        title="Edit product"
                        onClick={() => onEdit(product)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        title="Delete product"
                        onClick={() => onDelete(product.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && (
            <EmptyState message="No products match your filters." />
          )}
        </div>
        <div className="table-foot">
          Showing <b>{filtered.length}</b> of <b>{products.length}</b> products
        </div>
      </div>
    </>
  );
}
