import StatusBadge from "../../../components/ui/StatusBadge";
import { formatFullCurrency } from "../../../utils/formatters";

const Section = ({ title, children }) => (
  <div className="border border-gray-100 rounded-xl overflow-hidden">
    <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
      <p className="text-xs font-semibold text-oya-dark uppercase tracking-wide">{title}</p>
    </div>
    <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-3">{children}</div>
  </div>
);

const Field = ({ label, value }) => (
  <div>
    <p className="text-xs text-oya-muted">{label}</p>
    <p className="text-sm font-medium text-oya-dark mt-0.5">{value || "—"}</p>
  </div>
);

export default function Step5Review({ data }) {
  const { personal = {}, business = {}, loan = {} } = data;
  const creditScore = Math.floor(Math.random() * 30) + 60;
  const scoreColor = creditScore >= 75 ? "text-green-600" : creditScore >= 60 ? "text-yellow-600" : "text-red-600";
  const scoreLabel = creditScore >= 75 ? "Good" : creditScore >= 60 ? "Fair" : "Poor";

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-oya-dark">Review & Submit</h2>
        <p className="text-sm text-oya-muted mt-0.5">Confirm all details before submitting the application</p>
      </div>

      {/* Credit Score */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-oya-muted font-medium">Estimated Credit Score</p>
          <p className={`text-3xl font-bold mt-1 ${scoreColor}`}>{creditScore}<span className="text-sm font-normal text-oya-muted">/100</span></p>
          <span className={`text-xs font-semibold ${scoreColor}`}>{scoreLabel} — Application likely to be {creditScore >= 65 ? "approved" : "reviewed"}</span>
        </div>
        <div className="w-16 h-16 relative">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.9" fill="none" stroke={creditScore >= 75 ? "#2E7D32" : creditScore >= 60 ? "#F9A825" : "#C62828"}
              strokeWidth="3" strokeDasharray={`${creditScore} 100`} strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-oya-dark">{creditScore}%</span>
        </div>
      </div>

      <Section title="Personal Information">
        <Field label="Full Name" value={`${personal.firstName} ${personal.lastName}`} />
        <Field label="Phone" value={personal.phone} />
        <Field label="Date of Birth" value={personal.dob} />
        <Field label="Gender" value={personal.gender} />
        <Field label="State" value={personal.state} />
        <Field label="BVN" value={personal.bvn ? `***${personal.bvn.slice(-4)}` : "—"} />
        <div className="col-span-2">
          <Field label="Address" value={personal.address} />
        </div>
      </Section>

      <Section title="Business Information">
        <Field label="Business Name" value={business.businessName} />
        <Field label="Business Type" value={business.businessType} />
        <Field label="Industry" value={business.industry} />
        <Field label="Years in Operation" value={business.yearsInOperation} />
        <Field label="Monthly Revenue" value={business.monthlyRevenue ? formatFullCurrency(Number(business.monthlyRevenue)) : "—"} />
        <Field label="Employees" value={business.employees} />
      </Section>

      <Section title="Loan Details">
        <Field label="Loan Type" value={loan.loanType} />
        <Field label="Loan Purpose" value={loan.loanPurpose} />
        <Field label="Amount Requested" value={loan.loanAmount ? formatFullCurrency(Number(loan.loanAmount)) : "—"} />
        <Field label="Tenure" value={loan.tenure ? `${loan.tenure} months` : "—"} />
        <Field label="Interest Rate" value={loan.interestRate ? `${loan.interestRate}% per month` : "—"} />
        <Field label="Repayment Frequency" value={loan.repaymentFrequency} />
      </Section>

      <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 flex gap-2">
        <svg className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-xs text-yellow-700">By submitting this application, you confirm that all information provided is accurate and complete. False information may lead to rejection or legal action.</p>
      </div>
    </div>
  );
}