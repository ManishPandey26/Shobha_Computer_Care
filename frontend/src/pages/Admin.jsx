import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import DashboardStats from "../components/admin/DashboardStats";
import AdminManagement from "../components/admin/AdminManagement";
import ProductListAdmin from "./admin/ProductListAdmin";
import ProductFormAdmin from "./admin/ProductFormAdmin";
import AdminCategories from "./admin/Categories";
import UserListAdmin from "../components/admin/UserListAdmin";
import OrderListAdmin from "../components/admin/OrderListAdmin";
import ReviewManagement from "../components/admin/ReviewManagement";
import ServiceManagement from "../components/admin/ServiceManagement";
import BookingManagement from "../components/admin/BookingManagement";
import ContactMessages from "../components/admin/ContactMessages";
import AprioriMetrics from "../components/admin/AprioriMetrics";

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const navItems = [
    {
      id: "dashboard",
      icon: "📊",
      label: "Dashboard",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "products",
      icon: "📦",
      label: "View Products",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "add-product",
      icon: "➕",
      label: "Add Product",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "categories",
      icon: "📂",
      label: "Categories",
      color: "from-orange-500 to-red-500",
    },
    {
      id: "orders",
      icon: "🛒",
      label: "Orders",
      color: "from-orange-500 to-yellow-500",
    },
    {
      id: "reviews",
      icon: "📝",
      label: "Reviews",
      color: "from-pink-500 to-rose-500",
    },
    {
      id: "apriori",
      icon: "🔗",
      label: "Apriori Metrics",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "services",
      icon: "🔧",
      label: "Services",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "bookings",
      icon: "📅",
      label: "Bookings",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "contact",
      icon: "💬",
      label: "Contact Messages",
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: "users",
      icon: "👥",
      label: "Users",
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: "admins",
      icon: "👥",
      label: "Manage Admins",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "w-72" : "w-20"
          } bg-gradient-to-b from-slate-800 to-slate-900 border-r border-slate-700 shadow-2xl transition-all duration-300 flex flex-col`}
        >
          {/* Logo Section */}
          <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-amber-500/10 to-amber-600/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center font-bold text-lg shadow-lg">
                IH
              </div>
              {sidebarOpen && (
                <div>
                  <h3 className="text-xl font-black text-amber-400">
                    Shobha Computer Care{" "}
                  </h3>
                  <p className="text-xs text-gray-400">Admin Panel</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  section === item.id
                    ? `bg-gradient-to-r ${item.color} shadow-lg`
                    : "hover:bg-slate-700/50 text-gray-300"
                }`}
                title={!sidebarOpen ? item.label : ""}
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="font-medium">{item.label}</span>
                    {section === item.id && (
                      <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded-full">
                        Active
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-slate-700 space-y-3 bg-slate-800/50">
            {sidebarOpen && (
              <div className="px-4 py-3 bg-slate-700/50 rounded-lg border border-slate-600">
                <p className="text-xs text-gray-400 mb-1">Logged in as</p>
                <p className="text-sm font-semibold text-amber-400 truncate">
                  {user?.email}
                </p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 transition-all duration-200 group"
            >
              <span className="text-xl">🚪</span>
              {sidebarOpen && <span className="font-medium">Logout</span>}
            </button>

            {/* Toggle Sidebar */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-full flex items-center justify-center px-4 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600 transition-colors"
            >
              {sidebarOpen ? "◄" : "►"}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 px-8 py-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-1">
                  {section === "dashboard" && "📊 Dashboard"}
                  {section === "products" && "📦 View Products"}
                  {section === "add-product" && "➕ Add New Product"}
                  {section === "categories" && "📂 Categories"}
                  {section === "admins" && "👥 Admin Management"}
                </h1>
                <p className="text-sm text-gray-400">
                  {section === "dashboard" && "Overview and key metrics"}
                  {section === "products" && "Manage existing products"}
                  {section === "add-product" && "Create new product"}
                  {section === "categories" && "Manage product categories"}
                  {section === "admins" && "Manage admin users"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Welcome back!</p>
                <p className="text-lg font-semibold text-amber-400">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-8">
            <div className="max-w-7xl">
              {/* Dashboard Section */}
              {section === "dashboard" && (
                <div className="space-y-8">
                  {/* Stats Cards */}
                  <DashboardStats />

                  {/* Quick Actions */}
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                    <h2 className="text-2xl font-bold mb-6 text-amber-400">
                      ⚡ Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        {
                          title: "Add New Product",
                          desc: "Create a new product",
                          action: "add-product",
                          icon: "➕",
                          color: "from-blue-500 to-cyan-500",
                        },
                        {
                          title: "Manage Categories",
                          desc: "Create/edit categories",
                          action: "categories",
                          icon: "📂",
                          color: "from-green-500 to-emerald-500",
                        },
                        {
                          title: "View All Products",
                          desc: "Manage existing products",
                          action: "products",
                          icon: "📦",
                          color: "from-purple-500 to-pink-500",
                        },
                      ].map((action) => (
                        <button
                          key={action.action}
                          onClick={() => setSection(action.action)}
                          className={`group p-6 rounded-xl bg-gradient-to-br ${action.color} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                        >
                          <div className="text-4xl mb-3">{action.icon}</div>
                          <h3 className="text-lg font-bold text-white mb-1">
                            {action.title}
                          </h3>
                          <p className="text-white/80 text-sm">{action.desc}</p>
                          <div className="mt-4 flex items-center text-white/60 group-hover:text-white transition-colors">
                            <span>Click to open →</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Info Cards */}
                  {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-xl">
                      <h3 className="text-xl font-bold text-amber-400 mb-4">
                        💡 How it works
                      </h3>
                      <ul className="space-y-3 text-gray-300 text-sm">
                        <li className="flex gap-3">
                          <span>1️⃣</span>
                          <span>Create product categories first</span>
                        </li>
                        <li className="flex gap-3">
                          <span>2️⃣</span>
                          <span>Add products with category selection</span>
                        </li>
                        <li className="flex gap-3">
                          <span>3️⃣</span>
                          <span>Products auto-appear on website</span>
                        </li>
                        <li className="flex gap-3">
                          <span>4️⃣</span>
                          <span>Track inventory and stock levels</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-xl">
                      <h3 className="text-xl font-bold text-amber-400 mb-4">
                        📈 Quick Stats
                      </h3>
                      <div className="space-y-2 text-sm text-gray-300">
                        <p>
                          💾 All products are automatically synced with the
                          website
                        </p>
                        <p>
                          📊 Dashboard updates in real-time as products change
                        </p>
                        <p>
                          🔒 Admin access is secure and role-based protected
                        </p>
                        <p>⚙️ Upload images directly from your computer</p>
                      </div>
                    </div>
                  </div> */}
                </div>
              )}

              {/* Other Sections */}
              {section === "products" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <ProductListAdmin />
                </div>
              )}

              {section === "add-product" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <ProductFormAdmin />
                </div>
              )}

              {section === "categories" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <AdminCategories /> {/* ✅ Using AdminCategories */}
                </div>
              )}

              {section === "admins" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <AdminManagement />
                </div>
              )}

              {section === "users" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <UserListAdmin />
                </div>
              )}

              {section === "orders" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <OrderListAdmin />
                </div>
              )}

              {section === "reviews" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <ReviewManagement />
                </div>
              )}

              {section === "services" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <ServiceManagement />
                </div>
              )}
              {section === "apriori" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <AprioriMetrics />
                </div>
              )}
              {section === "bookings" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <BookingManagement />
                </div>
              )}
              {section === "contact" && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
                  <ContactMessages />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
