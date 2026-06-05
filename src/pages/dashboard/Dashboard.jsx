import AppLayout from "../../components/layout/AppLayout";
import KpiCard from "../../components/ui/KpiCard";
import StatusBadge from "../../components/ui/StatusBadge";
import { DisbursementChart, RepaymentChart, IndustryChart } from "./DashboardCharts";
import { kpiData, recentApplications, branchPerformance } from "../../data/mockData";
import { formatCurrency, formatFullCurrency, formatDate, formatPercent } from "../../utils/formatters";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


const kpiCards = [
  {
    title: "Total Applications",
    value: "1,284",
    change: "12% increase this month",
    changeType: "up",
    iconBg: "bg-green-50",
    icon: (
      <svg className="w-5 h-5 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Total Disbursed",
    value: formatCurrency(kpiData.totalDisbursed),
    change: "8.4% increase this month",
    changeType: "up",
    iconBg: "bg-yellow-50",
    icon: (
      <svg className="w-5 h-5 text-oya-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Repayment Rate",
    value: formatPercent(kpiData.repaymentRate),
    change: "2.1% improvement",
    changeType: "up",
    iconBg: "bg-blue-50",
    icon: (
      <svg className="w-5 h-5 text-oya-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: "NPL Ratio",
    value: formatPercent(kpiData.nplRatio),
    change: "0.3% increase — monitor",
    changeType: "down",
    iconBg: "bg-red-50",
    icon: (
      <svg className="w-5 h-5 text-oya-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  {
    title: "Active Loans",
    value: kpiData.activeLoans.toLocaleString(),
    change: "Currently being tracked",
    changeType: "neutral",
    iconBg: "bg-green-50",
    icon: (
      <svg className="w-5 h-5 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    title: "Pending Review",
    value: kpiData.pendingReview.toString(),
    change: "Awaiting officer action",
    changeType: "neutral",
    iconBg: "bg-yellow-50",
    icon: (
      <svg className="w-5 h-5 text-oya-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Overdue Loans",
    value: kpiData.overdueLoans.toString(),
    change: "Requires immediate action",
    changeType: "down",
    iconBg: "bg-red-50",
    icon: (
      <svg className="w-5 h-5 text-oya-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  {
    title: "Collected This Month",
    value: formatCurrency(kpiData.collectedThisMonth),
    change: "On track for target",
    changeType: "up",
    iconBg: "bg-blue-50",
    icon: (
      <svg className="w-5 h-5 text-oya-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];


  export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <AppLayout>
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-oya-dark">Dashboard</h1>
            <p className="text-sm text-oya-muted mt-0.5">{today} · {user?.branch}</p>
          </div>
          
          <button
              onClick={() => navigate("/loans/new")}
              className="flex items-center gap-2 bg-oya-green hover:bg-green-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
            
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Loan Application
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => (
            <KpiCard key={card.title} {...card} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <DisbursementChart />
          </div>
          <div>
            <IndustryChart />
          </div>
        </div>

        {/* Repayment Trend + Branch Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RepaymentChart />

          {/* This is For Branch Performance */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-oya-dark">Branch Performance</h3>
              <p className="text-xs text-oya-muted mt-0.5">Loans issued and collections by branch</p>
            </div>
            <div className="space-y-3">
              {branchPerformance.map((branch) => {
                const rate = Math.round((branch.collected / branch.disbursed) * 100);
                return (
                  <div key={branch.branch}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-oya-dark">{branch.branch}</span>
                      <span className="text-xs text-oya-muted">{rate}% collected</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-oya-green h-1.5 rounded-full transition-all"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-0.5">
                      <span className="text-xs text-oya-muted">{branch.loans} loans</span>
                      <span className="text-xs text-oya-muted">{formatCurrency(branch.disbursed)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* This is For Recent Applications Table */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-oya-dark">Recent Applications</h3>
              <p className="text-xs text-oya-muted mt-0.5">Latest loan applications across all branches</p>
            </div>
            
              <button
                onClick={() => navigate("/loans")}
                className="text-xs text-oya-green hover:underline font-medium"
              >
                View all →
              </button>

          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Loan ID", "Applicant", "Business", "Branch", "Amount", "Type", "Officer", "Date", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-medium text-oya-muted pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentApplications.map((loan) => (
                  <tr key={loan.id} className="hover:bg-gray-50 transition">
                    <td className="py-3 pr-4 text-xs font-mono text-oya-green font-medium whitespace-nowrap">{loan.id}</td>
                    <td className="py-3 pr-4 font-medium text-oya-dark whitespace-nowrap text-xs">{loan.applicant}</td>
                    <td className="py-3 pr-4 text-oya-muted text-xs">{loan.business}</td>
                    <td className="py-3 pr-4 text-oya-muted text-xs whitespace-nowrap">{loan.branch}</td>
                    <td className="py-3 pr-4 font-medium text-oya-dark text-xs whitespace-nowrap">{formatFullCurrency(loan.amount)}</td>
                    <td className="py-3 pr-4">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${loan.type === "SME" ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-700"}`}>
                        {loan.type}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-oya-muted text-xs whitespace-nowrap">{loan.officer}</td>
                    <td className="py-3 pr-4 text-oya-muted text-xs whitespace-nowrap">{formatDate(loan.date)}</td>
                    <td className="py-3"><StatusBadge status={loan.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}