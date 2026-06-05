import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import StatusBadge from "../../components/ui/StatusBadge";
import { allLoans } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

const STATUSES = ["all", "pending", "review", "approved", "disbursed", "rejected"];
const PER_PAGE = 8;

export default function AllLoans() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  const filtered = useMemo(() => {
    let result = [...allLoans];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.applicant.toLowerCase().includes(q) ||
          l.id.toLowerCase().includes(q) ||
          l.business.toLowerCase().includes(q) ||
          l.branch.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") result = result.filter((l) => l.status === statusFilter);
    if (typeFilter !== "all") result = result.filter((l) => l.type === typeFilter);
    result.sort((a, b) => {
      let valA = a[sortBy], valB = b[sortBy];
      if (sortBy === "amount") { valA = Number(valA); valB = Number(valB); }
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return result;
  }, [search, statusFilter, typeFilter, sortBy, sortDir]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(col); setSortDir("desc"); }
  };

  const SortIcon = ({ col }) => (
    <span className={`ml-1 text-xs ${sortBy === col ? "text-oya-green" : "text-gray-300"}`}>
      {sortBy === col ? (sortDir === "asc" ? "↑" : "↓") : "↕"}
    </span>
  );

  const statusCounts = STATUSES.reduce((acc, s) => {
    acc[s] = s === "all" ? allLoans.length : allLoans.filter((l) => l.status === s).length;
    return acc;
  }, {});

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-oya-dark">All Loan Applications</h1>
            <p className="text-sm text-oya-muted mt-0.5">{filtered.length} applications found</p>
          </div>
          <button
            onClick={() => navigate("/loans/new")}
            className="flex items-center gap-2 bg-oya-green hover:bg-green-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Application
          </button>
        </div>

        {/* Status Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit flex-wrap">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition
                ${statusFilter === s ? "bg-white text-oya-dark shadow-sm" : "text-oya-muted hover:text-oya-dark"}`}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full
                ${statusFilter === s ? "bg-oya-green text-white" : "bg-gray-200 text-oya-muted"}`}>
                {statusCounts[s]}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-48 relative">
            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-oya-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by name, ID, business or branch..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green"
          >
            <option value="all">All Types</option>
            <option value="Micro">Micro</option>
            <option value="SME">SME</option>
          </select>
          {(search || statusFilter !== "all" || typeFilter !== "all") && (
            <button
              onClick={() => { setSearch(""); setStatusFilter("all"); setTypeFilter("all"); setPage(1); }}
              className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear filters
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {[
                    { label: "Loan ID", col: "id" },
                    { label: "Applicant", col: "applicant" },
                    { label: "Branch", col: "branch" },
                    { label: "Amount", col: "amount" },
                    { label: "Type", col: "type" },
                    { label: "Credit Score", col: "creditScore" },
                    { label: "Officer", col: "officer" },
                    { label: "Date", col: "date" },
                    { label: "Status", col: "status" },
                    { label: "", col: null },
                  ].map(({ label, col }) => (
                    <th
                      key={label}
                      onClick={() => col && handleSort(col)}
                      className={`text-left text-xs font-medium text-oya-muted px-4 py-3 whitespace-nowrap
                        ${col ? "cursor-pointer hover:text-oya-dark" : ""}`}
                    >
                      {label}
                      {col && <SortIcon col={col} />}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-12 text-oya-muted text-sm">
                      No applications match your search
                    </td>
                  </tr>
                ) : (
                  paginated.map((loan) => (
                    <tr
                      key={loan.id}
                      className="hover:bg-gray-50 transition cursor-pointer"
                      onClick={() => navigate(`/loans/${loan.id}`)}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-oya-green font-semibold whitespace-nowrap">
                        {loan.id}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-oya-dark text-xs whitespace-nowrap">{loan.applicant}</p>
                        <p className="text-xs text-oya-muted">{loan.business}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{loan.branch}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-oya-dark whitespace-nowrap">
                        {formatFullCurrency(loan.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded font-medium
                          ${loan.type === "SME" ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-700"}`}>
                          {loan.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 bg-gray-100 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${loan.creditScore >= 75 ? "bg-oya-green" : loan.creditScore >= 60 ? "bg-yellow-400" : "bg-red-400"}`}
                              style={{ width: `${loan.creditScore}%` }}
                            />
                          </div>
                          <span className="text-xs text-oya-muted">{loan.creditScore}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{loan.officer}</td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{formatDate(loan.date)}</td>
                      <td className="px-4 py-3"><StatusBadge status={loan.status} /></td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-oya-green hover:underline font-medium whitespace-nowrap">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <p className="text-xs text-oya-muted">
                Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 text-xs rounded-lg transition
                      ${p === page ? "bg-oya-green text-white" : "hover:bg-gray-50 text-oya-muted"}`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}