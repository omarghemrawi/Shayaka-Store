import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CheckCircle2, Download, Plus } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import PageHeader from "../components/PageHeader";
import ProductModal from "../components/ProductModal";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Discounts from "../pages/Discounts";
import Settings from "../pages/Settings";
import { initialOrders, initialProducts } from "../data/mockData";
import "../styles/global.css";

const pageInfo = {
  "/admin": ["Overview", "Here’s what’s happening with your store today."],
  "/admin/products": ["Products", "Manage your products, pricing and stock."],
  "/admin/categories": [
    "Categories",
    "Organize products into clear collections.",
  ],
  "/admin/orders": [
    "Orders",
    "Review customer orders and update their status.",
  ],
  "/admin/customers": [
    "Customers",
    "View your store customers and their activity.",
  ],
  "/admin/discounts": ["Discounts", "Manage promotions and special offers."],
  "/admin/settings": [
    "Settings",
    "Manage your store and administrator details.",
  ],
};

export default function AdminLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [productModal, setProductModal] = useState(null);
  const [toast, setToast] = useState("");
  const [toastTimer, setToastTimer] = useState(null);
  const currentPath = location.pathname.replace(/\/+$/, "") || "/admin";
  const [title, description] = pageInfo[currentPath] || pageInfo["/admin"];

  const notify = (message) => {
    setToast(message);
    if (toastTimer) window.clearTimeout(toastTimer);
    setToastTimer(window.setTimeout(() => setToast(""), 2600));
  };
  const saveProduct = (product) => {
    if (productModal?.id)
      setProducts((current) =>
        current.map((item) =>
          item.id === productModal.id ? { ...item, ...product } : item,
        ),
      );
    else
      setProducts((current) => [
        {
          ...product,
          id: `SH-${2100 + current.length}`,
          image:
            product.image ||
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=120&h=120&fit=crop",
        },
        ...current,
      ]);
    setProductModal(null);
    notify(
      productModal?.id
        ? "Product updated successfully"
        : "Product added successfully",
    );
  };
  const deleteProduct = (id) => {
    const product = products.find((item) => item.id === id);
    if (!window.confirm(`Delete ${product?.name || "this product"}?`)) return;
    setProducts((current) => current.filter((item) => item.id !== id));
    notify("Product deleted");
  };
  const updateOrder = (id, status) => {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
    notify("Order status updated");
  };
  const pageActions = useMemo(
    () =>
      currentPath === "/admin/products" ? (
        <button
          className="btn btn-primary"
          onClick={() => setProductModal({ type: "new" })}
        >
          <Plus size={16} /> Add product
        </button>
      ) : (
        <button
          className="btn btn-light"
          onClick={() =>
            notify("Report export will be connected to the backend")
          }
        >
          <Download size={16} /> Export
        </button>
      ),
    [currentPath],
  );

  return (
    <div className="admin-root">
      <div className="app-shell">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        <main className="main-area">
          <Topbar
            title={title}
            query={query}
            onQueryChange={setQuery}
            onMenuClick={() => setMenuOpen(true)}
          />
          <div className="page-wrap">
            <PageHeader
              title={title}
              description={description}
              actions={pageActions}
            />
            <Routes>
              <Route
                index
                element={<Dashboard products={products} orders={orders} />}
              />
              <Route
                path="products"
                element={
                  <Products
                    products={products}
                    query={query}
                    onAdd={() => setProductModal({ type: "new" })}
                    onEdit={(product) => setProductModal(product)}
                    onDelete={deleteProduct}
                  />
                }
              />
              <Route
                path="categories"
                element={<Categories notify={notify} />}
              />
              <Route
                path="orders"
                element={
                  <Orders
                    orders={orders}
                    query={query}
                    onUpdate={updateOrder}
                  />
                }
              />
              <Route path="customers" element={<Customers query={query} />} />
              <Route path="discounts" element={<Discounts notify={notify} />} />
              <Route path="settings" element={<Settings notify={notify} />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
            <footer className="footer">
              <span>© 2026 Shayaka Store</span>
              <span>Made for a better shopping experience</span>
            </footer>
          </div>
        </main>
        {productModal && (
          <ProductModal
            product={productModal.id ? productModal : null}
            onClose={() => setProductModal(null)}
            onSave={saveProduct}
          />
        )}
        {toast && (
          <div className="toast">
            <CheckCircle2 size={18} />
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
