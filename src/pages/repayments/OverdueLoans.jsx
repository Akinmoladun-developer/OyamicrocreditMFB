import { useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import { overdueLoans } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

const urgencyConfig = (days) => {
  if (days >= 60) return { label: "Critical", bg: "bg-red-100", text: "text-red-700", bar: "bg-red-500" };
  if (days >= 30) return { label: "High", bg: "bg-orange-100", text: "text-orange-700", bar: "bg-orange-500" };
  return { label: "Medium", bg: "bg-yellow-100", text: "text-yellow-700", bar: "bg-yellow-500" };
};

export default function OverdueLoans() {
  const [loans, setLoans] = useState(overdueLoans);
  const [showContactModal, setShowContactModal] = useState(null);
  const [contactNote, setContactNote] = useState("");
  const [contacted, setContacted] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const totalOverdue = loans.reduce((s, l) => s + l.overdueAmount, 0);
  const criticalCount = loans.filter((l) => l.daysOverdue >= 60).length;

  const handleContact = (loan) => {
    setContacted((prev) => ({ ...prev, [loan.id]: { note: contactNote, date: new Date().toLocaleDateString() } }));
    setSuccessMsg(`Contact logged for ${loan.applicant}.`);
    setTimeout(() => setSuccessMsg(""), 3000);
    setShowContactModal(null);
    setContactNote("");
  };

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-oya-dark">Overdue Loans</h1>
          <p className="text-sm text-oya-muted mt-0.5">Loans requiring immediate follow-up action</p>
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
            { label: "Total Overdue Amount", value: formatFullCurrency(totalOverdue), bg: "bg-red-50", textColor: "text-red-600" },
            { label: "Overdue Accounts", value: `${loans.length} loans`, bg: "bg-orange-50", textColor: "text-orange-600" },
            { label: "Critical (60+ days)", value: `${criticalCount} loans`, bg: "bg-red-50", textColor: "text-red-700" },
          ].map((card) => (
            <div key={card.label} className={`${card.bg} rounded-xl p-4`}>
              <p className="text-xs text-oya-muted font-medium">{card.label}</p>
              <p className={`text-xl font-bold mt-1 ${card.textColor}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Warning Banner */}
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3">
          <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-red-700">Immediate Action Required</p>
            <p className="text-xs text-red-600 mt-0.5">
              {criticalCount} loan(s) are over 60 days overdue. These accounts must be escalated to management and legal team immediately.
            </p>
          </div>
        </div>

        {/* Overdue Cards */}
        <div className="space-y-4">
          {loans.sort((a, b) => b.daysOverdue - a.daysOverdue).map((loan) => {
            const urgency = urgencyConfig(loan.daysOverdue);
            const hasContacted = contacted[loan.id];
            const repaymentProgress = Math.round(((loan.totalInstallments - loan.missedInstallments) / loan.totalInstallments) * 100);

            return (
              <div key={loan.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                {/* Urgency Bar */}
                <div className={`h-1 ${urgency.bar}`} />

                <div className="p-5">
                  <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-oya-dark">{loan.applicant}</p>
                          <span className="font-mono text-xs text-oya-green">{loan.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${urgency.bg} ${urgency.text}`}>
                            {urgency.label} Risk
                          </span>
                        </div>
                        <p className="text-xs text-oya-muted mt-0.5">{loan.business} · {loan.branch} · Officer: {loan.officer}</p>
                        <p className="text-xs text-oya-muted mt-0.5 flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          {loan.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {hasContacted ? (
                        <div className="text-xs bg-green-50 text-green-700 border border-green-100 px-3 py-1.5 rounded-lg">
                          ✓ Contacted on {hasContacted.date}
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowContactModal(loan)}
                          className="text-xs bg-oya-green text-white px-3 py-1.5 rounded-lg hover:bg-green-800 transition"
                        >
                          Log Contact
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {[
                      { label: "Days Overdue", value: `${loan.daysOverdue} days`, color: "text-red-600" },
                      { label: "Overdue Amount", value: formatFullCurrency(loan.overdueAmount), color: "text-red-600" },
                      { label: "Loan Amount", value: formatFullCurrency(loan.loanAmount), color: "text-oya-dark" },
                      { label: "Last Payment", value: formatDate(loan.lastPaymentDate), color: "text-oya-dark" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-oya-muted">{stat.label}</p>
                        <p className={`text-sm font-bold mt-0.5 ${stat.color}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Repayment Progress */}
                  <div>
                    <div className="flex justify-between text-xs text-oya-muted mb-1">
                      <span>Repayment progress ({loan.totalInstallments - loan.missedInstallments}/{loan.totalInstallments} installments)</span>
                      <span className="font-medium">{repaymentProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-oya-green h-2 rounded-full"
                        style={{ width: `${repaymentProgress}%` }}
                      />
                    </div>
                    <p className="text-xs text-red-500 mt-1">{loan.missedInstallments} missed installment(s)</p>
                  </div>

                  {/* Contact note */}
                  {hasContacted?.note && (
                    <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                      <p className="text-xs text-blue-700"><span className="font-medium">Contact note:</span> {hasContacted.note}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <h3 className="text-base font-bold text-oya-dark mb-1">Log Customer Contact</h3>
            <p className="text-xs text-oya-muted mb-4">
              {showContactModal.applicant} · {showContactModal.phone}
            </p>

            <div className="space-y-3 mb-5">
              <div>
                <label className="text-sm font-medium text-oya-dark block mb-1.5">Contact Method</label>
                <select className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green">
                  <option>Phone Call</option>
                  <option>SMS</option>
                  <option>In-person Visit</option>
                  <option>WhatsApp</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-oya-dark block mb-1.5">Contact Note</label>
                <textarea
                  value={contactNote}
                  onChange={(e) => setContactNote(e.target.value)}
                  rows={3}
                  placeholder="e.g. Spoke with customer. Promised payment by Friday."
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setShowContactModal(null); setContactNote(""); }}
                className="flex-1 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleContact(showContactModal)}
                className="flex-1 py-2 text-sm bg-oya-green text-white rounded-lg hover:bg-green-800 font-medium transition"
              >
                Save Contact Log
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}