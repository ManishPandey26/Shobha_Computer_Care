import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  StatsCard,
  RevenueChart,
  OrderStatusChart,
  MonthlySalesChart,
  TopProductsChart,
} from "./Charts";

export default function DashboardStats() {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalUsers: 0,
    lowStockProducts: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Chart data states
  const [orderStatusData, setOrderStatusData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [topProductsData, setTopProductsData] = useState([]);
  const [revenueData, setRevenueData] = useState([]);

  useEffect(() => {
    fetchAllData();
  }, [token]);

  async function fetchAllData() {
    try {
      setLoading(true);
      setError("");

      // ✅ 1. Fetch Products
      const productsRes = await fetch("/api/products?limit=1000");
      const productsData = await productsRes.json();
      const allProducts = productsData.items || [];
      const totalProducts = productsData.total || allProducts.length;

      // ✅ 2. Fetch Categories
      const categoriesRes = await fetch("/api/categories");
      const categoriesData = await categoriesRes.json();
      const totalCategories = Array.isArray(categoriesData)
        ? categoriesData.length
        : 0;

      // ✅ 3. Calculate Low Stock (stock < 5)
      const lowStockProducts = allProducts.filter(
        (p) => p.stockQty < 5 && p.stockQty > 0,
      ).length;

      // ✅ 4. Fetch Orders (for revenue and charts)
      const ordersRes = await fetch("/api/orders?limit=1000", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ordersData = await ordersRes.json();
      const orders = ordersData.items || [];

      // ✅ 5. Calculate Total Revenue
      const totalRevenue = orders.reduce(
        (sum, order) => sum + (order.total || 0),
        0,
      );

      // ✅ 6. Order Status Distribution (DYNAMIC)
      const statusMap = {};
      orders.forEach((order) => {
        const status = order.status || "pending";
        statusMap[status] = (statusMap[status] || 0) + 1;
      });

      const statusColors = {
        pending: "#f59e0b",
        processing: "#3b82f6",
        shipped: "#8b5cf6",
        delivered: "#10b981",
        cancelled: "#ef4444",
        confirmed: "#06b6d4",
      };

      const orderStatusData = Object.entries(statusMap).map(
        ([label, value]) => ({
          label: label.charAt(0).toUpperCase() + label.slice(1),
          value,
          color: statusColors[label] || "#6b7280",
        }),
      );
      setOrderStatusData(orderStatusData);

      // ✅ 7. Monthly Revenue Data (Last 6 Months - DYNAMIC)
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const now = new Date();
      const monthlyRevenue = Array(6).fill(0);
      const monthlyOrderCount = Array(6).fill(0);

      orders.forEach((order) => {
        if (!order.createdAt) return;
        const orderDate = new Date(order.createdAt);
        const monthDiff = (now.getMonth() - orderDate.getMonth() + 12) % 12;
        if (monthDiff < 6) {
          const index = 5 - monthDiff;
          monthlyRevenue[index] += order.total || 0;
          monthlyOrderCount[index] += 1;
        }
      });

      // Monthly Revenue for Revenue Chart
      const revenueData = monthlyRevenue.map((value, i) => ({
        label: monthNames[(now.getMonth() - (5 - i) + 12) % 12],
        value: value,
      }));
      setRevenueData(revenueData);

      // Monthly Orders for Bar Chart
      const monthlyData = monthlyOrderCount.map((count, i) => ({
        label: monthNames[(now.getMonth() - (5 - i) + 12) % 12],
        value: count,
      }));
      setMonthlyData(monthlyData);

      // ✅ 8. Top Selling Products (DYNAMIC)
      const productSales = {};
      orders.forEach((order) => {
        (order.items || []).forEach((item) => {
          const name = item.name || item.product?.name || "Lenovo 14";
          productSales[name] = (productSales[name] || 0) + (item.quantity || 1);
        });
      });

      const topProducts = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([label, value]) => ({ label, value }));
      setTopProductsData(topProducts);

      // ✅ 9. Total Users (if you have user endpoint)
      try {
        const usersRes = await fetch("/api/users?limit=1", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const usersData = await usersRes.json();
        setStats((prev) => ({
          ...prev,
          totalUsers: usersData.total || 0,
        }));
      } catch (err) {
        console.log("Could not fetch users count");
      }

      // ✅ 10. Set all stats
      setStats({
        totalProducts,
        totalCategories,
        totalOrders: orders.length,
        totalUsers: 0, // Will be updated above
        lowStockProducts,
        totalRevenue,
      });
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: "#f59e0b",
      processing: "#3b82f6",
      shipped: "#8b5cf6",
      delivered: "#10b981",
      cancelled: "#ef4444",
      confirmed: "#06b6d4",
    };
    return colors[status] || "#6b7280";
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 animate-pulse"
          >
            <div className="h-4 bg-slate-700 rounded w-24 mb-2"></div>
            <div className="h-8 bg-slate-700 rounded w-16"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl mb-6">
        ❌ {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards - DYNAMIC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value={`Rs. ${stats.totalRevenue.toLocaleString()}`}
          // icon="💰"
          color="from-emerald-500 to-teal-500"
          subtitle={`${stats.totalOrders} orders`}
        />
        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          icon="🛒"
          color="from-blue-500 to-cyan-500"
          subtitle={`${orderStatusData.find((d) => d.label === "Pending")?.value || 0} pending`}
        />
        <StatsCard
          title="Products"
          value={stats.totalProducts}
          icon="📦"
          color="from-purple-500 to-pink-500"
          subtitle={`${stats.lowStockProducts} low stock`}
        />
        <StatsCard
          title="Categories"
          value={stats.totalCategories}
          icon="📂"
          color="from-orange-500 to-red-500"
        />
      </div>

      {/* Charts Row 1 - DYNAMIC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            📈 Revenue Overview
          </h3>
          <div className="h-[250px]">
            {revenueData.some((d) => d.value > 0) ? (
              <RevenueChart data={revenueData} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                No revenue data available yet
              </div>
            )}
          </div>
        </div>

        {/* Order Status Chart */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            🔄 Order Status Distribution
          </h3>
          <div className="h-[250px]">
            {orderStatusData.length > 0 ? (
              <OrderStatusChart data={orderStatusData} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                No orders yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Charts Row 2 - DYNAMIC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Sales Chart */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            📊 Monthly Orders
          </h3>
          <div className="h-[250px]">
            {monthlyData.some((d) => d.value > 0) ? (
              <MonthlySalesChart data={monthlyData.map((d) => d.value)} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                No order data available yet
              </div>
            )}
          </div>
        </div>

        {/* Top Products Chart */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            🏆 Top Selling Products
          </h3>
          <div className="h-[250px]">
            {topProductsData.length > 0 ? (
              <TopProductsChart data={topProductsData} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                No product sales data yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats Footer - DYNAMIC */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-4 text-center">
          <p className="text-2xl font-bold text-emerald-400">
            {stats.totalOrders}
          </p>
          <p className="text-xs text-gray-400">Total Orders</p>
        </div>
        <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-4 text-center">
          <p className="text-2xl font-bold text-blue-400">
            {stats.totalProducts}
          </p>
          <p className="text-xs text-gray-400">Total Products</p>
        </div>
        <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-4 text-center">
          <p className="text-2xl font-bold text-purple-400">
            {stats.totalCategories}
          </p>
          <p className="text-xs text-gray-400">Categories</p>
        </div>
        <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-4 text-center">
          <p className="text-2xl font-bold text-orange-400">
            {stats.lowStockProducts}
          </p>
          <p className="text-xs text-gray-400">Low Stock Items</p>
        </div>
      </div>
    </div>
  );
}
