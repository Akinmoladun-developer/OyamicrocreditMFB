import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { monthlyDisbursements, loansByIndustry, repaymentTrend } from "../../data/mockData";

const formatMillions = (value) => `₦${(value / 1000000).toFixed(1)}M`;

export function DisbursementChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-oya-dark">Monthly Disbursements vs Collections</h3>
          <p className="text-xs text-oya-muted mt-0.5">Full year 2026 overview</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-oya-muted">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-oya-green inline-block"></span>Disbursed</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-oya-lime inline-block"></span>Collected</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={monthlyDisbursements} barSize={14} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatMillions} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(value, name) => [formatMillions(value), name === "disbursed" ? "Disbursed" : "Collected"]}
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
          />
          <Bar dataKey="disbursed" fill="#2E7D32" radius={[4, 4, 0, 0]} />
          <Bar dataKey="collected" fill="#A5D6A7" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RepaymentChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-oya-dark">Repayment Rate Trend</h3>
        <p className="text-xs text-oya-muted mt-0.5">Monthly repayment performance</p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={repaymentTrend}>
          <defs>
            <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
          <YAxis domain={[85, 96]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: "#757575" }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(value) => [`${value}%`, "Repayment Rate"]}
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
          />
          <Area type="monotone" dataKey="rate" stroke="#2E7D32" strokeWidth={2} fill="url(#rateGradient)" dot={{ fill: "#2E7D32", r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IndustryChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-oya-dark">Loans by Industry</h3>
        <p className="text-xs text-oya-muted mt-0.5">Portfolio distribution</p>
      </div>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie data={loansByIndustry} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
              {loansByIndustry.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, "Share"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-col gap-2 flex-1">
          {loansByIndustry.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                <span className="text-xs text-oya-muted">{item.name}</span>
              </div>
              <span className="text-xs font-medium text-oya-dark">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}