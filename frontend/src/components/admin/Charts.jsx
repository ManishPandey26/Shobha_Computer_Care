import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useAuth } from "../../contexts/AuthContext";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

// Chart colors
const COLORS = {
  primary: "#f59e0b",
  secondary: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  info: "#3b82f6",
  purple: "#8b5cf6",
  pink: "#ec4899",
  indigo: "#6366f1",
  cyan: "#06b6d4",
  orange: "#f97316",
  teal: "#14b8a6",
  rose: "#f43f5e",
};

const CHART_COLORS = [
  COLORS.primary,
  COLORS.secondary,
  COLORS.purple,
  COLORS.pink,
  COLORS.cyan,
  COLORS.orange,
  COLORS.teal,
  COLORS.rose,
  COLORS.indigo,
];

const CHART_BG_COLORS = CHART_COLORS.map((c) => c + "40");

export function RevenueChart({ data = [] }) {
  const chartData = {
    labels: data.map((d) => d.label) || [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
    ],
    datasets: [
      {
        label: "Revenue (Rs.)",
        data: data.map((d) => d.value) || [
          12000, 19000, 15000, 25000, 22000, 30000,
        ],
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primary + "20",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: COLORS.primary,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#94a3b8", font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "#334155",
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
        callbacks: {
          label: function (context) {
            return `Rs. ${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      y: {
        grid: { color: "#334155" },
        ticks: { color: "#94a3b8", font: { size: 11 } },
        beginAtZero: true,
      },
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { size: 11 } },
      },
    },
  };

  return <Line data={chartData} options={options} />;
}

export function OrderStatusChart({ data = [] }) {
  const defaultData = [
    { label: "Pending", value: 5, color: COLORS.warning },
    { label: "Processing", value: 8, color: COLORS.info },
    { label: "Shipped", value: 12, color: COLORS.purple },
    { label: "Delivered", value: 20, color: COLORS.secondary },
    { label: "Cancelled", value: 3, color: COLORS.danger },
  ];

  const chartData = data.length > 0 ? data : defaultData;

  const chartConfig = {
    labels: chartData.map((d) => d.label),
    datasets: [
      {
        data: chartData.map((d) => d.value),
        backgroundColor: chartData.map((d) => d.color + "80"),
        borderColor: chartData.map((d) => d.color),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#94a3b8",
          font: { size: 11 },
          padding: 15,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "#334155",
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
        callbacks: {
          label: function (context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage =
              total > 0 ? ((context.parsed / total) * 100).toFixed(1) : 0;
            return `${context.label}: ${context.parsed} (${percentage}%)`;
          },
        },
      },
    },
    cutout: "65%",
  };

  return <Doughnut data={chartConfig} options={options} />;
}

export function MonthlySalesChart({ data = [] }) {
  const months = [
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

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Orders",
        data:
          data.length > 0
            ? data
            : [12, 19, 15, 25, 22, 30, 28, 35, 32, 40, 38, 45],
        backgroundColor: COLORS.primary + "60",
        borderColor: COLORS.primary,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: COLORS.primary + "80",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#94a3b8", font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "#334155",
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
      },
    },
    scales: {
      y: {
        grid: { color: "#334155" },
        ticks: { color: "#94a3b8", font: { size: 11 } },
        beginAtZero: true,
      },
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { size: 11 } },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}

export function TopProductsChart({ data = [] }) {
  const defaultData = [
    { label: "Product A", value: 45, color: COLORS.primary },
    { label: "Product B", value: 38, color: COLORS.secondary },
    { label: "Product C", value: 32, color: COLORS.purple },
    { label: "Product D", value: 28, color: COLORS.pink },
    { label: "Product E", value: 22, color: COLORS.cyan },
  ];

  const chartData = data.length > 0 ? data : defaultData;

  const config = {
    labels: chartData.map((d) => d.label),
    datasets: [
      {
        label: "Sales",
        data: chartData.map((d) => d.value),
        backgroundColor: chartData.map(
          (d, i) => CHART_BG_COLORS[i % CHART_BG_COLORS.length],
        ),
        borderColor: chartData.map(
          (d, i) => CHART_COLORS[i % CHART_COLORS.length],
        ),
        borderWidth: 2,
        borderRadius: 6,
        barPercentage: 0.6,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1e293b",
        borderColor: "#334155",
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
        callbacks: {
          label: function (context) {
            return `Sales: ${context.parsed.x}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "#334155" },
        ticks: { color: "#94a3b8", font: { size: 11 } },
        beginAtZero: true,
      },
      y: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { size: 11 } },
      },
    },
  };

  return <Bar data={config} options={options} />;
}

export function StatsCard({ title, value, icon, color, subtitle, trend }) {
  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 hover:border-slate-500 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div
          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-2xl shadow-lg`}
        >
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <span
            className={`text-xs font-medium ${trend.positive ? "text-emerald-400" : "text-red-400"}`}
          >
            {trend.positive ? "↑" : "↓"} {trend.value}%
          </span>
          <span className="text-xs text-gray-500">vs last month</span>
        </div>
      )}
    </div>
  );
}
