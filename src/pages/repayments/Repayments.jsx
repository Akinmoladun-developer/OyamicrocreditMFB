import { useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import { repaymentSchedules } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

const installmentStatus = {
  paid:     { label: "Paid",     bg: "bg-green-100",  text: "text-green-700"  },
  due:      { label: "Due",      bg: "bg-yellow-100", text: "text-yellow-700" },
  overdue:  { label: "Overdue",  bg: "bg-red-100",    text: "text-red-700"    },
  upcoming: { label: "Upcoming", bg: "bg-gray-100",   text: "text-gray-600"   },
};

function RepaymentScheduleCard({ schedule, onMarkPaid }) {
  const paid = schedule.installments.filter((i) => i.status === "paid").length;
  const totalPaid = schedule.installments.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const remaining = schedule.installments.filter((i) => i.status !== "paid").reduce((s, i) => s + i.total, 0);
  const progress = Math.round((paid / schedule.installments.length) * 100);

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      {/* Card Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <p className="text-sm font-bold text-oya-dark">{schedule.applicant}</p>
            <p className="font-mono text-xs text-oya-green mt-0.5">{schedule.loanId}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-oya-muted">Principal</p>
            <p className="text-sm font-bold text-oya-dark">{formatFullCurrency(schedule.principal)}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-oya-muted mb-1.5">
            <span>{paid} of {schedule.installments.length} installments paid</span>
            <span className="font-medium text-oya-green">{progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div className="bg-oya-green h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-xs mt-2">
            <span className="text-oya-muted">Paid: <span className="text-oya-green font-medium">{formatFullCurrency(totalPaid)}</span></span>
            <span className="text-oya-muted">Remaining: <span className="text-oya-dark font-medium">{formatFullCurrency(remaining)}</span></span>
          </div>
        </div>
      </div>

      {/* Installments Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-gray-50">
            <tr>
              {["#", "Due Date", "Principal", "Interest", "Total", "Balance", "Status", "Paid On", "Action"].map((h) => (
                <th key={h} className="text-left font-medium text-oya-muted px-4 py-2.5 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {schedule.installments.map((inst) => {
              const sc = installmentStatus[inst.status];
              return (
                <tr key={inst.no} className={`${inst.status === "overdue" ? "bg-red-50" : inst.status === "due" ? "bg-yellow-50" : ""}`}>
                  <td className="px-4 py-2.5 font-medium text-oya-dark">{inst.no}</td>
                  <td className="px-4 py-2.5 text-oya-muted whitespace-nowrap">{formatDate(inst.dueDate)}</td>
                  <td className="px-4 py-2.5 text-oya-dark whitespace-nowrap">{formatFullCurrency(inst.principal)}</td>
                  <td className="px-4 py-2.5 text-oya-dark whitespace-nowrap">{formatFullCurrency(inst.interest)}</td>
                  <td className="px-4 py-2.5 font-semibold text-oya-dark whitespace-nowrap">{formatFullCurrency(inst.total)}</td>
                  <td className="px-4 py-2.5 text-oya-muted whitespace-nowrap">{formatFullCurrency(inst.balance)}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>{sc.label}</span>
                  </td>
                  <td className="px-4 py-2.5 text-oya-muted whitespace-nowrap">
                    {inst.paidDate ? formatDate(inst.paidDate) : "—"}
                  </td>
                  <td className="px-4 py-2.5">
                    {(inst.status === "due" || inst.status === "overdue") && (
                      <button
                        onClick={() => onMarkPaid(schedule.loanId, inst.no)}
                        className="text-xs bg-oya-green text-white px-2.5 py-1 rounded-lg hover:bg-green-800 transition whitespace-nowrap"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Repayments() {
  const [schedules, setSchedules] = useState(repaymentSchedules);
  const [successMsg, setSuccessMsg] = useState("");

  const handleMarkPaid = (loanId, installmentNo) => {
    setSchedules((prev) => ({
      ...prev,
      [loanId]: {
        ...prev[loanId],
        installments: prev[loanId].installments.map((inst) =>
          inst.no === installmentNo
            ? { ...inst, status: "paid", paidDate: new Date().toISOString().split("T")[0] }
            : inst.no === installmentNo + 1 && inst.status === "upcoming"
            ? { ...inst, status: "due" }
            : inst
        ),
      },
    }));
    setSuccessMsg(`Installment #${installmentNo} marked as paid successfully.`);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const allInstallments = Object.values(schedules).flatMap((s) => s.installments);
  const totalCollected = allInstallments.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const totalDue = allInstallments.filter((i) => i.status === "due" || i.status === "overdue").reduce((s, i) => s + i.total, 0);

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-oya-dark">Repayment Tracking</h1>
          <p className="text-sm text-oya-muted mt-0.5">Monitor and log installment payments</p>
        </div>

        {/* Success Toast */}
        {successMsg && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {successMsg}
          </div>
        )}

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Collected", value: formatFullCurrency(totalCollected), bg: "bg-green-50", textColor: "text-oya-green" },
            { label: "Currently Due", value: formatFullCurrency(totalDue), bg: "bg-yellow-50", textColor: "text-yellow-600" },
            { label: "Active Schedules", value: Object.keys(schedules).length.toString(), bg: "bg-blue-50", textColor: "text-blue-600" },
          ].map((card) => (
            <div key={card.label} className={`${card.bg} rounded-xl p-4`}>
              <p className="text-xs text-oya-muted font-medium">{card.label}</p>
              <p className={`text-xl font-bold mt-1 ${card.textColor}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Schedules */}
        <div className="space-y-4">
          {Object.values(schedules).map((schedule) => (
            <RepaymentScheduleCard
              key={schedule.loanId}
              schedule={schedule}
              onMarkPaid={handleMarkPaid}
            />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}