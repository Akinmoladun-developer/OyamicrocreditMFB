import { useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";
import { reportData, monthlyDisbursements } from "../../data/mockData";
import { formatCurrency, formatFullCurrency } from "../../utils/formatters";

const formatM = (v) => `₦${(v / 1000000).toFixed(1)}M`;

function ExportButton({ label }) {
  return (
    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 transition text-oya-muted">
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      {label}
    </button>
  );
}

export default function Reports() {
  const [activeTab, setActiveTab] = useState("portfolio");
  const { summary, quarterlyDisbursements, industryBreakdown, branchSummary } = reportData;

  const tabs = [
    { id: "portfolio", label: "Portfolio Summary" },
    { id: "disbursements", label: "Disbursements" },
    { id: "industry", label: "Industry Analysis" },
    { id: "branches", label: "Branch Report" },
  ];

  return (
    <AppLayout>
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-oya-dark">Reports & Analytics</h1>
            <p className="text-sm text-oya-muted mt-0.5">Portfolio performance and operational insights</p>
          </div>
          <div className="flex gap-2">
            <ExportButton label="Export CSV" />
            <ExportButton label="Export PDF" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition
                ${activeTab === tab.id ? "bg-white text-oya-dark shadow-sm" : "text-oya-muted hover:text-oya-dark"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Summary Tab */}
        {activeTab === "portfolio" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Portfolio", value: formatCurrency(summary.totalPortfolio), sub: "Total disbursed" },
                { label: "Total Borrowers", value: summary.totalBorrowers.toLocaleString(), sub: `${summary.activeBorrowers} active` },
                { label: "Avg Loan Size", value: formatFullCurrency(summary.avgLoanSize), sub: `${summary.avgTenure} months avg tenure` },
                { label: "Interest Earned", value: formatCurrency(summary.totalInterestEarned), sub: "Total revenue" },
              ].map((card) => (
                <div key={card.label} className="bg-white rounded-xl border border-gray-100 p-4">
                  <p className="text-xs text-oya-muted">{card.label}</p>
                  <p className="text-xl font-bold text-oya-dark mt-1">{card.value}</p>
                  <p className="text-xs text-oya-muted mt-1">{card.sub}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-oya-dark">Monthly Disbursements 2026</h3>
                <ExportButton label="Export" />
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={monthlyDisbursements} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={formatM} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => [formatM(v)]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="disbursed" fill="#2E7D32" radius={[4, 4, 0, 0]} name="Disbursed" />
                  <Bar dataKey="collected" fill="#A5D6A7" radius={[4, 4, 0, 0]} name="Collected" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-gray-100 p-4">
                <h3 className="text-sm font-semibold text-oya-dark mb-3">Key Ratios</h3>
                <div className="space-y-3">
                  {[
                    { label: "NPL Ratio", value: "4.7%", status: "warning" },
                    { label: "Portfolio at Risk (PAR30)", value: "6.2%", status: "warning" },
                    { label: "Repayment Rate", value: "91.3%", status: "good" },
                    { label: "Avg Interest Rate", value: `${summary.avgInterestRate}% /month`, status: "good" },
                    { label: "Total Write-offs", value: formatCurrency(summary.totalWriteOff), status: "bad" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-oya-muted">{row.label}</span>
                      <span className={`text-sm font-semibold
                        ${row.status === "good" ? "text-oya-green"
                          : row.status === "warning" ? "text-yellow-600"
                          : "text-red-600"}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4">
                <h3 className="text-sm font-semibold text-oya-dark mb-3">Loan Type Distribution</h3>
                <div className="space-y-3">
                  {[
                    { type: "Micro Loans", count: 782, pct: 61, color: "bg-oya-green" },
                    { type: "SME Loans", count: 431, pct: 34, color: "bg-blue-500" },
                    { type: "Agricultural", count: 58, pct: 5, color: "bg-yellow-500" },
                  ].map((item) => (
                    <div key={item.type}>
                      <div className="flex justify-between text-xs text-oya-muted mb-1">
                        <span>{item.type}</span>
                        <span>{item.count} loans · {item.pct}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Disbursements Tab */}
        {activeTab === "disbursements" && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-oya-dark">Quarterly Disbursements</h3>
                <ExportButton label="Export" />
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={quarterlyDisbursements} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={formatM} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v, n) => [n === "amount" ? formatM(v) : v, n === "amount" ? "Amount" : "Loans"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="amount" fill="#2E7D32" radius={[4, 4, 0, 0]} name="amount" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-oya-dark">Quarterly Breakdown</h3>
                <ExportButton label="Export CSV" />
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {["Quarter", "Loans Issued", "Total Disbursed", "Avg Loan Size", "Growth"].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-oya-muted px-5 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {quarterlyDisbursements.map((q, i) => {
                    const prev = quarterlyDisbursements[i - 1];
                    const growth = prev ? (((q.amount - prev.amount) / prev.amount) * 100).toFixed(1) : null;
                    return (
                      <tr key={q.quarter} className="hover:bg-gray-50">
                        <td className="px-5 py-3 text-sm font-medium text-oya-dark">{q.quarter}</td>
                        <td className="px-5 py-3 text-sm text-oya-dark">{q.loans}</td>
                        <td className="px-5 py-3 text-sm font-semibold text-oya-dark">{formatM(q.amount)}</td>
                        <td className="px-5 py-3 text-sm text-oya-muted">{formatFullCurrency(Math.round(q.amount / q.loans))}</td>
                        <td className="px-5 py-3">
                          {growth ? (
                            <span className={`text-xs font-semibold ${Number(growth) >= 0 ? "text-oya-green" : "text-red-600"}`}>
                              {Number(growth) >= 0 ? "↑" : "↓"} {Math.abs(growth)}%
                            </span>
                          ) : <span className="text-xs text-oya-muted">—</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Industry Tab */}
        {activeTab === "industry" && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-oya-dark mb-4">Portfolio by Industry</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={industryBreakdown} layout="vertical" barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis type="number" tickFormatter={formatM} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="industry" tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip formatter={(v) => [formatM(v), "Disbursed"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="amount" fill="#2E7D32" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-oya-dark">Industry Risk Analysis</h3>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {["Industry", "No. of Loans", "Total Disbursed", "NPL Ratio", "Risk Level"].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-oya-muted px-5 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {industryBreakdown.map((row) => (
                    <tr key={row.industry} className="hover:bg-gray-50">
                      <td className="px-5 py-3 text-sm font-medium text-oya-dark">{row.industry}</td>
                      <td className="px-5 py-3 text-sm text-oya-dark">{row.loans}</td>
                      <td className="px-5 py-3 text-sm font-semibold text-oya-dark">{formatM(row.amount)}</td>
                      <td className="px-5 py-3 text-sm font-semibold text-red-600">{row.npl}%</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium
                          ${row.npl <= 4 ? "bg-green-100 text-green-700"
                            : row.npl <= 6 ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"}`}>
                          {row.npl <= 4 ? "Low" : row.npl <= 6 ? "Medium" : "High"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Branch Tab */}
        {activeTab === "branches" && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-oya-dark mb-4">Branch Disbursements vs Collections</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={branchSummary} barSize={16} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="branch" tick={{ fontSize: 10, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={formatM} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => [formatM(v)]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="disbursed" fill="#2E7D32" radius={[4, 4, 0, 0]} name="Disbursed" />
                  <Bar dataKey="collected" fill="#A5D6A7" radius={[4, 4, 0, 0]} name="Collected" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-oya-dark">Branch Performance Table</h3>
                <ExportButton label="Export CSV" />
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {["Branch", "Officers", "Borrowers", "Disbursed", "Collected", "Collection Rate", "NPL"].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-oya-muted px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {branchSummary.map((row) => {
                    const rate = Math.round((row.collected / row.disbursed) * 100);
                    return (
                      <tr key={row.branch} className="hover:bg-gray-50">
                        <td className="px-5 py-3 text-sm font-medium text-oya-dark">{row.branch}</td>
                        <td className="px-5 py-3 text-sm text-oya-dark">{row.officers}</td>
                        <td className="px-5 py-3 text-sm text-oya-dark">{row.borrowers}</td>
                        <td className="px-5 py-3 text-sm font-semibold text-oya-dark">{formatM(row.disbursed)}</td>
                        <td className="px-5 py-3 text-sm text-oya-dark">{formatM(row.collected)}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-100 rounded-full h-1.5">
                              <div className="bg-oya-green h-1.5 rounded-full" style={{ width: `${rate}%` }} />
                            </div>
                            <span className="text-xs font-medium text-oya-green">{rate}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`text-xs font-semibold ${row.npl <= 4.5 ? "text-oya-green" : row.npl <= 6 ? "text-yellow-600" : "text-red-600"}`}>
                            {row.npl}%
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
      </div>
    </AppLayout>
  );
}