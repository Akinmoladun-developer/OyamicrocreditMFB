import { useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import StatusBadge from "../../components/ui/StatusBadge";
import { allLoans } from "../../data/mockData";
import { formatFullCurrency, formatDate } from "../../utils/formatters";

export default function PendingLoans() {
  const navigate = useNavigate();
  const pending = allLoans.filter((l) => l.status === "pending" || l.status === "review");

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold text-oya-dark">Pending Review</h1>
          <p className="text-sm text-oya-muted mt-0.5">{pending.length} applications awaiting action</p>
        </div>

        {pending.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-16 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-sm font-medium text-oya-dark">All caught up!</p>
            <p className="text-xs text-oya-muted mt-1">No applications pending review</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map((loan) => (
              <div
                key={loan.id}
                onClick={() => navigate(`/loans/${loan.id}`)}
                className="bg-white rounded-xl border border-gray-100 p-4 flex items-center justify-between gap-4 cursor-pointer hover:border-oya-green hover:shadow-sm transition flex-wrap"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                    ${loan.status === "review" ? "bg-blue-50" : "bg-yellow-50"}`}>
                    <svg className={`w-5 h-5 ${loan.status === "review" ? "text-blue-600" : "text-yellow-600"}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-oya-dark">{loan.applicant}</p>
                      <span className="font-mono text-xs text-oya-green">{loan.id}</span>
                    </div>
                    <p className="text-xs text-oya-muted mt-0.5">{loan.business} · {loan.branch} · {formatDate(loan.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="text-right">
                    <p className="text-sm font-bold text-oya-dark">{formatFullCurrency(loan.amount)}</p>
                    <p className="text-xs text-oya-muted">{loan.type} Loan</p>
                  </div>
                  <StatusBadge status={loan.status} />
                  <button className="text-xs bg-oya-green text-white px-3 py-1.5 rounded-lg hover:bg-green-800 transition">
                    Review →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}