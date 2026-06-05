import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import { disbursements } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

const methodIcon = (method) => {
  if (method === "Mobile Money") return "📱";
  return "🏦";
};

const statusConfig = {
  completed: { label: "Completed", bg: "bg-green-100", text: "text-green-700" },
  pending:   { label: "Pending",   bg: "bg-yellow-100", text: "text-yellow-700" },
  failed:    { label: "Failed",    bg: "bg-red-100",    text: "text-red-700" },
};

export default function Disbursements() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [showConfirmModal, setShowConfirmModal] = useState(null);
  const [disbursed, setDisbursed] = useState(disbursements);

  const filtered = filter === "all" ? disbursed : disbursed.filter((d) => d.status === filter);

  const totalDisbursed = disbursed.filter((d) => d.status === "completed").reduce((s, d) => s + d.amount, 0);
  const pendingCount = disbursed.filter((d) => d.status === "pending").length;
  const pendingAmount = disbursed.filter((d) => d.status === "pending").reduce((s, d) => s + d.amount, 0);

  const handleConfirmDisbursement = (id) => {
    setDisbursed((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "completed", date: new Date().toISOString().split("T")[0] } : d
      )
    );
    setShowConfirmModal(null);
  };

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-oya-dark">Disbursements</h1>
            <p className="text-sm text-oya-muted mt-0.5">Track and confirm loan disbursements</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Disbursed", value: formatFullCurrency(totalDisbursed), sub: `${disbursed.filter((d) => d.status === "completed").length} transactions`, color: "bg-green-50", iconColor: "text-oya-green" },
            { label: "Pending Disbursement", value: formatFullCurrency(pendingAmount), sub: `${pendingCount} awaiting confirmation`, color: "bg-yellow-50", iconColor: "text-yellow-600" },
            { label: "This Month", value: formatFullCurrency(disbursed.filter((d) => d.date?.startsWith("2026-05")).reduce((s, d) => s + d.amount, 0)), sub: `${disbursed.filter((d) => d.date?.startsWith("2026-05")).length} transactions in May`, color: "bg-blue-50", iconColor: "text-blue-600" },
          ].map((card) => (
            <div key={card.label} className={`${card.color} rounded-xl p-4 border border-white`}>
              <p className="text-xs text-oya-muted font-medium">{card.label}</p>
              <p className="text-xl font-bold text-oya-dark mt-1">{card.value}</p>
              <p className="text-xs text-oya-muted mt-1">{card.sub}</p>
            </div>
          ))}
        </div>

        {/* This is For The Filter Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition
                ${filter === f ? "bg-white text-oya-dark shadow-sm" : "text-oya-muted hover:text-oya-dark"}`}
            >
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* This is For The Disbursements Table */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Disbursement ID", "Loan ID", "Applicant", "Branch", "Bank / Method", "Amount", "Disbursed By", "Date", "Status", "Action"].map((h) => (
                    <th key={h} className="text-left text-xs font-medium text-oya-muted px-4 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((d) => {
                  const sc = statusConfig[d.status];
                  return (
                    <tr key={d.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-3 font-mono text-xs text-oya-green font-semibold">{d.id}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => navigate(`/loans/${d.loanId}`)}
                          className="font-mono text-xs text-blue-600 hover:underline"
                        >
                          {d.loanId}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-oya-dark whitespace-nowrap">{d.applicant}</td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{d.branch}</td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-oya-dark">{methodIcon(d.method)} {d.bankName}</p>
                        <p className="text-xs text-oya-muted">{d.accountNumber}</p>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold text-oya-dark whitespace-nowrap">
                        {formatFullCurrency(d.amount)}
                      </td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">{d.disbursedBy}</td>
                      <td className="px-4 py-3 text-xs text-oya-muted whitespace-nowrap">
                        {d.date ? formatDate(d.date) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {d.status === "pending" ? (
                          <button
                            onClick={() => setShowConfirmModal(d)}
                            className="text-xs bg-oya-green text-white px-3 py-1.5 rounded-lg hover:bg-green-800 transition whitespace-nowrap"
                          >
                            Confirm
                          </button>
                        ) : (
                          <span className="text-xs text-oya-muted">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-oya-dark text-center mb-1">Confirm Disbursement</h3>
            <p className="text-xs text-oya-muted text-center mb-5">You are about to confirm the following disbursement</p>

            <div className="bg-gray-50 rounded-xl p-4 space-y-2 mb-5">
              {[
                { label: "Applicant", value: showConfirmModal.applicant },
                { label: "Loan ID", value: showConfirmModal.loanId },
                { label: "Amount", value: formatFullCurrency(showConfirmModal.amount) },
                { label: "Bank", value: showConfirmModal.bankName },
                { label: "Account", value: showConfirmModal.accountNumber },
                { label: "Method", value: showConfirmModal.method },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-xs">
                  <span className="text-oya-muted">{row.label}</span>
                  <span className="font-medium text-oya-dark">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(null)}
                className="flex-1 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleConfirmDisbursement(showConfirmModal.id)}
                className="flex-1 py-2 text-sm bg-oya-green text-white rounded-lg hover:bg-green-800 font-medium transition"
              >
                Confirm & Disburse
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}