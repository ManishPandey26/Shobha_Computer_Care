import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { getFrequentlyBoughtTogether } from "../../services/aprioriService";

export default function AprioriMetrics() {
  const { token } = useAuth();
  const [rules, setRules] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [token]);

  async function fetchData() {
    try {
      setLoading(true);
      const data = await getFrequentlyBoughtTogether(0.02, 0.5, 50);
      setRules(data.data || []);
      setStats(data.stats);
    } catch (err) {
      console.error("Error fetching Apriori data:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500 mx-auto"></div>
        <p className="mt-2 text-gray-400">Running Apriori Algorithm...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            🔗 Apriori Algorithm
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Association Rule Mining - Finds products frequently bought together
          </p>
        </div>
        {stats && (
          <div className="text-sm text-gray-400">
            Rules found:{" "}
            <span className="text-white font-bold">{stats.totalRules}</span>
          </div>
        )}
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
            <p className="text-2xl font-bold text-white">
              {stats.totalTransactions}
            </p>
            <p className="text-xs text-gray-400">Orders Analyzed</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
            <p className="text-2xl font-bold text-white">
              {stats.totalProducts}
            </p>
            <p className="text-xs text-gray-400">Products</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
            <p className="text-2xl font-bold text-white">{stats.totalRules}</p>
            <p className="text-xs text-gray-400">Association Rules</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
            <p className="text-2xl font-bold text-white">
              {stats.minSupport * 100}%
            </p>
            <p className="text-xs text-gray-400">Min Support</p>
          </div>
        </div>
      )}

      {/* Top Rules */}
      {rules.length > 0 && (
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
            <h3 className="text-white font-semibold">
              🔗 Top Association Rules
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-700/30 border-b border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    #
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    Products
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    Confidence
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    Support
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    Lift
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.slice(0, 10).map((rule, index) => (
                  <tr
                    key={index}
                    className="border-t border-slate-700/50 hover:bg-slate-700/20"
                  >
                    <td className="px-4 py-3 text-sm text-gray-400">
                      #{index + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {rule.antecedentDetails.map((p) => (
                          <span
                            key={p._id}
                            className="text-xs text-white px-2 py-1 bg-blue-500/20 rounded"
                          >
                            {p.name}
                          </span>
                        ))}
                        <span className="text-green-400 text-xs">→</span>
                        {rule.consequentDetails.map((p) => (
                          <span
                            key={p._id}
                            className="text-xs text-white px-2 py-1 bg-emerald-500/20 rounded"
                          >
                            {p.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-emerald-400">
                      {(rule.confidence * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-sm text-blue-400">
                      {(rule.support * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-sm text-purple-400">
                      {rule.lift.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                        Active ✅
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
