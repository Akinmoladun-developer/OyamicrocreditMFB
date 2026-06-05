import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import StatusBadge from "../../components/ui/StatusBadge";
import { allLoans, loanActivities, loanDetails } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";
import { useAuth } from "../../context/AuthContext";

const Section = ({ title, children }) => (
  <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
    <div className="bg-gray-50 px-5 py-3 border-b border-gray-100">
      <p className="text-xs font-semibold text-oya-dark uppercase tracking-wide">{title}</p>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Field = ({ label, value }) => (
  <div>
    <p className="text-xs text-oya-muted">{label}</p>
    <p className="text-sm font-medium text-oya-dark mt-0.5">{value || "—"}</p>
  </div>
);

export default function LoanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const loan = allLoans.find((l) => l.id === id);
  const details = loanDetails[id];
  const activities = loanActivities[id] || [];

  const [status, setStatus] = useState(loan?.status || "pending");
  const [showActionModal, setShowActionModal] = useState(null);
  const [actionNote, setActionNote] = useState("");
  const [localActivities, setLocalActivities] = useState(activities);
  const [actionDone, setActionDone] = useState(false);

  if (!loan) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <p className="text-oya-dark font-semibold">Loan not found</p>
          <button onClick={() => navigate("/loans")} className="text-sm text-oya-green hover:underline">
            ← Back to All Loans
          </button>
        </div>
      </AppLayout>
    );
  }

  const creditScore = loan.creditScore;
  const scoreColor = creditScore >= 75 ? "text-green-600" : creditScore >= 60 ? "text-yellow-600" : "text-red-600";
  const scoreBar = creditScore >= 75 ? "bg-oya-green" : creditScore >= 60 ? "bg-yellow-400" : "bg-red-400";

  const canAct = ["pending", "review"].includes(status) && !actionDone;
  const isManager = user?.role === "manager" || user?.role === "admin";

  const handleAction = (action) => {
    const newStatus = action === "approve" ? "approved" : action === "reject" ? "rejected" : "review";
    const actionLabel = action === "approve" ? "Application Approved" : action === "reject" ? "Application Rejected" : "Escalated for Review";
    const newActivity = {
      action: actionLabel,
      user: user?.name,
      role: user?.role?.replace("_", " "),
      date: new Date().toISOString().replace("T", " ").slice(0, 16),
      note: actionNote || `${actionLabel} by ${user?.name}.`,
    };
    setStatus(newStatus);
    setLocalActivities((prev) => [...prev, newActivity]);
    setActionDone(true);
    setShowActionModal(null);
    setActionNote("");
  };

  return (
    <AppLayout>
      <div className="space-y-5 max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/loans")}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
            >
              <svg className="w-4 h-4 text-oya-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-oya-dark font-mono">{loan.id}</h1>
                <StatusBadge status={status} />
              </div>
              <p className="text-sm text-oya-muted mt-0.5">{loan.applicant} · {loan.branch} · {formatDate(loan.date)}</p>
            </div>
          </div>

          {/* This For Action Buttons */}
          {canAct && (
            <div className="flex items-center gap-2">
              {!isManager && (
                <button
                  onClick={() => setShowActionModal("escalate")}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                  Escalate
                </button>
              )}
              <button
                onClick={() => setShowActionModal("reject")}
                className="flex items-center gap-1.5 px-4 py-2 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Reject
              </button>
              <button
                onClick={() => setShowActionModal("approve")}
                className="flex items-center gap-1.5 px-4 py-2 text-sm bg-oya-green text-white rounded-lg hover:bg-green-800 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Approve
              </button>
            </div>
          )}

          {actionDone && (
            <div className={`text-sm font-medium px-4 py-2 rounded-lg
              ${status === "approved" ? "bg-green-50 text-green-700" : status === "rejected" ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"}`}>
              {status === "approved" ? "✓ Application Approved" : status === "rejected" ? "✗ Application Rejected" : "↑ Escalated for Review"}
            </div>
          )}
        </div>

        {/* Credit Score Banner */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-6 flex-wrap">
            <div>
              <p className="text-xs text-oya-muted">Credit Score</p>
              <p className={`text-3xl font-bold ${scoreColor}`}>
                {creditScore}<span className="text-sm font-normal text-oya-muted">/100</span>
              </p>
            </div>
            <div className="w-40">
              <div className="flex justify-between text-xs text-oya-muted mb-1">
                <span>0</span><span>100</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className={`${scoreBar} h-2 rounded-full`} style={{ width: `${creditScore}%` }} />
              </div>
              <p className={`text-xs font-semibold mt-1 ${scoreColor}`}>
                {creditScore >= 75 ? "Good — Recommend Approval" : creditScore >= 60 ? "Fair — Review Carefully" : "Poor — High Risk"}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Loan Amount", value: formatFullCurrency(loan.amount) },
              { label: "Loan Type", value: loan.type },
              { label: "Purpose", value: loan.purpose },
            ].map((item) => (
              <div key={item.label} className="text-center bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-oya-muted">{item.label}</p>
                <p className="text-sm font-semibold text-oya-dark mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* This is For The Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Personal Info */}
          <Section title="Personal Information">
            {details ? (
              <div className="grid grid-cols-2 gap-4">
                <Field label="Full Name" value={`${details.personal.firstName} ${details.personal.lastName}`} />
                <Field label="Phone" value={details.personal.phone} />
                <Field label="Date of Birth" value={details.personal.dob} />
                <Field label="Gender" value={details.personal.gender} />
                <Field label="Marital Status" value={details.personal.maritalStatus} />
                <Field label="State" value={details.personal.state} />
                <Field label="BVN" value={`***${details.personal.bvn?.slice(-4)}`} />
                <Field label="Email" value={details.personal.email} />
                <div className="col-span-2">
                  <Field label="Address" value={details.personal.address} />
                </div>
              </div>
            ) : (
              <p className="text-sm text-oya-muted">Detailed information not available for this record.</p>
            )}
          </Section>

          {/* Business Info */}
          <Section title="Business Information">
            {details ? (
              <div className="grid grid-cols-2 gap-4">
                <Field label="Business Name" value={details.business.businessName} />
                <Field label="Business Type" value={details.business.businessType} />
                <Field label="Industry" value={details.business.industry} />
                <Field label="Years in Operation" value={details.business.yearsInOperation} />
                <Field label="Monthly Revenue" value={formatFullCurrency(Number(details.business.monthlyRevenue))} />
                <Field label="Monthly Expenses" value={formatFullCurrency(Number(details.business.monthlyExpenses))} />
                <Field label="Employees" value={details.business.employees} />
                <div className="col-span-2">
                  <Field label="Business Address" value={details.business.businessAddress} />
                </div>
              </div>
            ) : (
              <p className="text-sm text-oya-muted">Detailed information not available for this record.</p>
            )}
          </Section>

          {/* Loan Terms */}
          <Section title="Loan Terms">
            {details ? (
              <div className="grid grid-cols-2 gap-4">
                <Field label="Loan Type" value={details.loan.loanType} />
                <Field label="Purpose" value={details.loan.loanPurpose} />
                <Field label="Amount" value={formatFullCurrency(Number(details.loan.loanAmount))} />
                <Field label="Tenure" value={`${details.loan.tenure} months`} />
                <Field label="Interest Rate" value={`${details.loan.interestRate}% per month`} />
                <Field label="Repayment" value={details.loan.repaymentFrequency} />
                <div className="col-span-2">
                  <Field label="Collateral / Guarantor" value={details.loan.collateral} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <Field label="Loan Amount" value={formatFullCurrency(loan.amount)} />
                <Field label="Loan Type" value={loan.type} />
                <Field label="Purpose" value={loan.purpose} />
                <Field label="Officer" value={loan.officer} />
              </div>
            )}
          </Section>

          {/* Documents */}
          <Section title="Uploaded Documents">
            <div className="space-y-2">
              {["Government-issued ID", "Passport Photograph", "Bank Statement (6 months)", "Proof of Business", "Utility Bill"].map((doc, i) => (
                <div key={doc} className={`flex items-center justify-between p-3 rounded-lg border
                  ${i < 3 ? "border-green-100 bg-green-50" : "border-gray-100 bg-gray-50"}`}>
                  <div className="flex items-center gap-2">
                    <svg className={`w-4 h-4 ${i < 3 ? "text-oya-green" : "text-oya-muted"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs text-oya-dark">{doc}</span>
                  </div>
                  {i < 3 ? (
                    <span className="text-xs text-oya-green font-medium">✓ Uploaded</span>
                  ) : (
                    <span className="text-xs text-oya-muted">Not uploaded</span>
                  )}
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Audit Trail */}
        <Section title="Activity & Audit Trail">
          <div className="space-y-4">
            {localActivities.length === 0 ? (
              <p className="text-sm text-oya-muted text-center py-4">No activity recorded yet.</p>
            ) : (
              localActivities.map((activity, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                      ${activity.action.includes("Approved") ? "bg-green-100"
                        : activity.action.includes("Rejected") ? "bg-red-100"
                        : activity.action.includes("Escalated") ? "bg-blue-100"
                        : "bg-gray-100"}`}>
                      <svg className={`w-4 h-4
                        ${activity.action.includes("Approved") ? "text-oya-green"
                          : activity.action.includes("Rejected") ? "text-oya-danger"
                          : activity.action.includes("Escalated") ? "text-oya-info"
                          : "text-oya-muted"}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d={activity.action.includes("Approved") ? "M5 13l4 4L19 7"
                            : activity.action.includes("Rejected") ? "M6 18L18 6M6 6l12 12"
                            : "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"} />
                      </svg>
                    </div>
                    {index < localActivities.length - 1 && (
                      <div className="w-0.5 bg-gray-100 flex-1 my-1" />
                    )}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <p className="text-sm font-medium text-oya-dark">{activity.action}</p>
                      <p className="text-xs text-oya-muted">{activity.date}</p>
                    </div>
                    <p className="text-xs text-oya-muted mt-0.5">
                      By <span className="font-medium text-oya-dark">{activity.user}</span> · {activity.role}
                    </p>
                    <p className="text-xs text-oya-muted mt-1 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                      {activity.note}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Section>

      </div>

      {/* Action Modal */}
      {showActionModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                ${showActionModal === "approve" ? "bg-green-100"
                  : showActionModal === "reject" ? "bg-red-100"
                  : "bg-blue-100"}`}>
                <svg className={`w-5 h-5
                  ${showActionModal === "approve" ? "text-oya-green"
                    : showActionModal === "reject" ? "text-red-600"
                    : "text-blue-600"}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d={showActionModal === "approve" ? "M5 13l4 4L19 7"
                      : showActionModal === "reject" ? "M6 18L18 6M6 6l12 12"
                      : "M7 11l5-5m0 0l5 5m-5-5v12"} />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-oya-dark capitalize">
                  {showActionModal === "escalate" ? "Escalate for Review" : `${showActionModal} Application`}
                </h3>
                <p className="text-xs text-oya-muted">{loan.id} · {loan.applicant}</p>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium text-oya-dark block mb-1.5">
                {showActionModal === "approve" ? "Approval Note" : showActionModal === "reject" ? "Rejection Reason" : "Escalation Note"}
                <span className="text-oya-muted font-normal"> (optional)</span>
              </label>
              <textarea
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                rows={3}
                placeholder={
                  showActionModal === "approve" ? "e.g. All documents verified. Credit score satisfactory."
                    : showActionModal === "reject" ? "e.g. Insufficient income to support repayment."
                    : "e.g. Loan amount exceeds officer limit. Escalating to manager."
                }
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setShowActionModal(null); setActionNote(""); }}
                className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAction(showActionModal)}
                className={`flex-1 px-4 py-2 text-sm text-white rounded-lg font-medium transition
                  ${showActionModal === "approve" ? "bg-oya-green hover:bg-green-800"
                    : showActionModal === "reject" ? "bg-red-600 hover:bg-red-700"
                    : "bg-blue-600 hover:bg-blue-700"}`}
              >
                Confirm {showActionModal === "escalate" ? "Escalation" : showActionModal === "approve" ? "Approval" : "Rejection"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}