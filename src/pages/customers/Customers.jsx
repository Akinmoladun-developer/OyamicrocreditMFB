import { useState, useMemo } from "react";
import AppLayout from "../../components/layout/AppLayout";
import { customers } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

const statusConfig = {
  active:    { label: "Active",    bg: "bg-green-100",  text: "text-green-700"  },
  watchlist: { label: "Watchlist", bg: "bg-yellow-100", text: "text-yellow-700" },
  defaulted: { label: "Defaulted", bg: "bg-red-100",    text: "text-red-700"    },
};

export default function Customers() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [view, setView] = useState("table");

  const filtered = useMemo(() => {
    let result = [...customers];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.business.toLowerCase().includes(q) ||
          c.branch.toLowerCase().includes(q) ||
          c.industry.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") result = result.filter((c) => c.status === statusFilter);
    return result;
  }, [search, statusFilter]);

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-oya-dark">Customers</h1>
            <p className="text-sm text-oya-muted mt-0.5">{filtered.length} borrowers in directory</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("table")}
              className={`p-2 rounded-lg border transition ${view === "table" ? "border-oya-green bg-green-50 text-oya-green" : "border-gray-200 text-oya-muted"}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M3 6h18M3 18h18" />
              </svg>
            </button>
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg border transition ${view === "grid" ? "border-oya-green bg-green-50 text-oya-green" : "border-gray-200 text-oya-muted"}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* This Section is For Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-48 relative">
            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-oya-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green"
            />
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {["all", "active", "watchlist", "defaulted"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition
                  ${statusFilter === s ? "bg-white text-oya-dark shadow-sm" : "text-oya-muted hover:text-oya-dark"}`}
              >
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table View */}
        {view === "table" && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {["Customer", "Business", "Branch", "Total Loans", "Total Borrowed", "Repayment Rate", "Joined", "Status"].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-oya-muted px-4 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((c) => {
                    const sc = statusConfig[c.status];
                    return (
                      <tr key={c.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-oya-green rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                            </div>
                            <div>
                              <p className="text-xs font-medium text-oya-dark whitespace-nowrap">{c.name}</p>
                              <p className="text-xs text-oya-muted">{c.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-xs text-oya-dark">{c.business}</p>
                          <p className="text-xs text-oya-muted">{c.industry}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{c.branch}</td>
                        <td className="px-4 py-3 text-xs text-oya-dark text-center">{c.totalLoans}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-oya-dark whitespace-nowrap">{formatFullCurrency(c.totalBorrowed)}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-12 bg-gray-100 rounded-full h-1.5">
                              <div
                                className={`h-1.5 rounded-full ${c.repaymentRate >= 85 ? "bg-oya-green" : c.repaymentRate >= 70 ? "bg-yellow-400" : "bg-red-400"}`}
                                style={{ width: `${c.repaymentRate}%` }}
                              />
                            </div>
                            <span className="text-xs text-oya-muted">{c.repaymentRate}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{formatDate(c.joinDate)}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                            {sc.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Grid View */}
        {view === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((c) => {
              const sc = statusConfig[c.status];
              return (
                <div key={c.id} className="bg-white rounded-xl border border-gray-100 p-4 hover:border-oya-green transition">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-oya-green rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-oya-dark">{c.name}</p>
                        <p className="text-xs text-oya-muted">{c.phone}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                      {sc.label}
                    </span>
                  </div>
                  <div className="space-y-2 border-t border-gray-50 pt-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-oya-muted">Business</span>
                      <span className="text-oya-dark font-medium truncate ml-4">{c.business}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-oya-muted">Branch</span>
                      <span className="text-oya-dark">{c.branch}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-oya-muted">Total Borrowed</span>
                      <span className="text-oya-dark font-semibold">{formatFullCurrency(c.totalBorrowed)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-oya-muted">Repayment Rate</span>
                      <span className={`font-semibold ${c.repaymentRate >= 85 ? "text-oya-green" : c.repaymentRate >= 70 ? "text-yellow-600" : "text-red-600"}`}>
                        {c.repaymentRate}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}