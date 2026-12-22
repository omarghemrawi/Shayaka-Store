import {
  ClipboardList,
  Package,
  Users,
  Wallet,
  ArrowUpRight,
} from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import "./Dashboard.css";

const recentOrders = [
  {
    id: "#SH-2048",
    customer: "Maya Khoury",
    date: "Nov 25, 2026",
    total: 110,
    status: "Processing",
  },
  {
    id: "#SH-2047",
    customer: "Lara Haddad",
    date: "Nov 25, 2026",
    total: 48,
    status: "Pending",
  },
  {
    id: "#SH-2046",
    customer: "Nour Saleh",
    date: "Nov 24, 2026",
    total: 176,
    status: "Shipped",
  },
  {
    id: "#SH-2045",
    customer: "Jana Farah",
    date: "Nov 24, 2026",
    total: 62,
    status: "Delivered",
  },
];
const chartValues = [72, 95, 83, 125, 110, 155, 142];

export default function Dashboard({ products, orders }) {
  const lowStock = products.filter((product) => product.stock < 10);
  return (
    <>
      <section className="stats-grid">
        <StatCard
          Icon={Wallet}
          label="Total revenue"
          value="$12,846.80"
          change="12.8%"
        />
        <StatCard
          Icon={ClipboardList}
          label="Total orders"
          value="248"
          change="8.2%"
        />
        <StatCard
          Icon={Users}
          label="Total customers"
          value="1,429"
          change="4.6%"
        />
        <StatCard
          Icon={Package}
          label="Products sold"
          value="586"
          change="2.4%"
          up={false}
        />
      </section>
      <section className="dashboard-grid">
        <div className="panel revenue-panel">
          <div className="panel-head">
            <div>
              <h2>Revenue overview</h2>
              <p>Track your store performance over time</p>
            </div>
            <select defaultValue="7 days">
              <option>7 days</option>
              <option>30 days</option>
              <option>12 months</option>
            </select>
          </div>
          <div className="chart-summary">
            <strong>$8,549.00</strong>
            <span className="positive">
              <ArrowUpRight size={15} /> 14.2%
            </span>
            <small>Revenue this week</small>
          </div>
          <div className="chart">
            <div className="chart-y">
              <span>$200</span>
              <span>$150</span>
              <span>$100</span>
              <span>$50</span>
              <span>$0</span>
            </div>
            <div className="chart-main">
              <div className="gridlines">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <svg
                viewBox="0 0 378 180"
                preserveAspectRatio="none"
                role="img"
                aria-label="Revenue chart"
              >
                <polyline
                  points={chartValues
                    .map((v, i) => `${i * 63},${180 - v}`)
                    .join(" ")}
                  fill="none"
                  stroke="#b17e62"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="chart-x">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day) => (
                    <span key={day}>{day}</span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="panel source-panel">
          <div className="panel-head">
            <div>
              <h2>Order overview</h2>
              <p>Current order distribution</p>
            </div>
          </div>
          <div className="donut-wrap">
            <div className="donut">
              <div>
                <b>{orders.length}</b>
                <small>Recent orders</small>
              </div>
            </div>
          </div>
          <div className="legend">
            <span>
              <i className="dot green" />
              Completed<b>54%</b>
            </span>
            <span>
              <i className="dot yellow" />
              Processing<b>28%</b>
            </span>
            <span>
              <i className="dot gray" />
              Pending<b>18%</b>
            </span>
          </div>
        </div>
      </section>
      <section className="dashboard-grid bottom-grid">
        <div className="panel table-panel">
          <div className="panel-head">
            <div>
              <h2>Recent orders</h2>
              <p>Latest activity from your store</p>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ORDER</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>TOTAL</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="strong-cell">{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td className="strong-cell">${order.total.toFixed(2)}</td>
                    <td>
                      <StatusBadge value={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="panel low-stock">
          <div className="panel-head">
            <div>
              <h2>Low stock alert</h2>
              <p>Products that need attention</p>
            </div>
          </div>
          <div className="alert-list">
            {lowStock.length ? (
              lowStock.map((product) => (
                <div className="alert-row" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="alert-name">
                    <b>{product.name}</b>
                    <small>
                      {product.stock === 0
                        ? "Out of stock"
                        : `${product.stock} units left`}
                    </small>
                  </div>
                  <span
                    className={`stock-pill ${product.stock === 0 ? "out" : ""}`}
                  >
                    {product.stock} left
                  </span>
                </div>
              ))
            ) : (
              <p className="muted-note">
                All products are sufficiently stocked.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
