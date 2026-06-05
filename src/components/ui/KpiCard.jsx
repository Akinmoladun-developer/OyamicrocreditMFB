export default function KpiCard({ title, value, change, changeType, icon, iconBg }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-oya-muted font-medium">{title}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-oya-dark">{value}</p>
        {change && (
          <p className={`text-xs mt-1 flex items-center gap-1 ${changeType === "up" ? "text-green-600" : changeType === "down" ? "text-red-600" : "text-oya-muted"}`}>
            {changeType === "up" ? "↑" : changeType === "down" ? "↓" : "•"} {change}
          </p>
        )}
      </div>
    </div>
  );
}