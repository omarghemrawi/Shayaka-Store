import { useMemo } from "react";
import { customers } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import "./Customers.css";
export default function Customers({ query }) {
  const filtered = useMemo(
    () =>
      customers.filter((customer) =>
        `${customer.name} ${customer.email}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <div className="panel table-panel">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>CUSTOMER</th>
              <th>EMAIL</th>
              <th>ORDERS</th>
              <th>TOTAL SPENT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr key={customer.email}>
                <td>
                  <div className="customer-cell">
                    <div className="avatar">
                      {customer.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <b>{customer.name}</b>
                  </div>
                </td>
                <td>{customer.email}</td>
                <td>{customer.orders}</td>
                <td className="strong-cell">${customer.spent.toFixed(2)}</td>
                <td>
                  <StatusBadge value={customer.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <EmptyState message="No customers found." />}
      </div>
    </div>
  );
}
