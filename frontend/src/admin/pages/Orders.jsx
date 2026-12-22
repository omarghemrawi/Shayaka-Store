import { useMemo, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import "./Orders.css";
const orderStatuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
export default function Orders({ orders, query, onUpdate }) {
  const [status, setStatus] = useState("All statuses");
  const filtered = useMemo(
    () =>
      orders.filter(
        (order) =>
          (status === "All statuses" || order.status === status) &&
          `${order.id} ${order.customer}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [orders, status, query],
  );
  return (
    <>
      <div className="toolbar">
        <div className="toolbar-left">
          <select
            className="filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option>All statuses</option>
            {orderStatuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <span className="result-count">{filtered.length} orders</span>
      </div>
      <div className="panel table-panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ORDER</th>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>ITEMS</th>
                <th>TOTAL</th>
                <th>PAYMENT</th>
                <th>STATUS</th>
                <th>UPDATE</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td className="strong-cell">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td>{order.items}</td>
                  <td className="strong-cell">
                    ${Number(order.total).toFixed(2)}
                  </td>
                  <td>{order.payment}</td>
                  <td>
                    <StatusBadge value={order.status} />
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={(event) =>
                        onUpdate(order.id, event.target.value)
                      }
                    >
                      {orderStatuses.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <EmptyState message="No orders found." />}
        </div>
        <div className="table-foot">
          Showing <b>{filtered.length}</b> orders
        </div>
      </div>
    </>
  );
}
