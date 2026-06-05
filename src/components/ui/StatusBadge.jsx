const statusConfig = {
  approved:  { label: "Approved",   bg: "bg-green-100",  text: "text-green-800"  },
  pending:   { label: "Pending",    bg: "bg-yellow-100", text: "text-yellow-800" },
  review:    { label: "In Review",  bg: "bg-blue-100",   text: "text-blue-800"   },
  disbursed: { label: "Disbursed",  bg: "bg-purple-100", text: "text-purple-800" },
  rejected:  { label: "Rejected",   bg: "bg-red-100",    text: "text-red-800"    },
  closed:    { label: "Closed",     bg: "bg-gray-100",   text: "text-gray-800"   },
  overdue:   { label: "Overdue",    bg: "bg-orange-100", text: "text-orange-800" },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.pending;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}