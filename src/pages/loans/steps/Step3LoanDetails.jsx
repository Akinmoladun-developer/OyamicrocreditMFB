import { useState, useEffect } from "react";
import FormField from "../../../components/ui/FormField";
import { formatFullCurrency } from "../../../utils/formatters";

export default function Step3LoanDetails({ data, onChange, errors }) {
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const handle = (e) => onChange({ ...data, [e.target.name]: e.target.value });

  useEffect(() => {
    if (data.loanAmount && data.tenure && data.interestRate) {
      const P = parseFloat(data.loanAmount);
      const r = parseFloat(data.interestRate) / 100 / 12;
      const n = parseInt(data.tenure);
      if (r === 0) {
        setMonthlyPayment(P / n);
      } else {
        const payment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        setMonthlyPayment(payment);
      }
    }
  }, [data.loanAmount, data.tenure, data.interestRate]);

  const inputClass = (field) =>
    `w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent transition
    ${errors[field] ? "border-red-300 bg-red-50" : "border-gray-200"}`;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-oya-dark">Loan Details</h2>
        <p className="text-sm text-oya-muted mt-0.5">Specify the loan amount and repayment terms</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Loan Type" required error={errors.loanType}>
          <select name="loanType" value={data.loanType || ""} onChange={handle} className={inputClass("loanType")}>
            <option value="">Select type</option>
            <option value="Micro">Micro Loan (up to ₦500,000)</option>
            <option value="SME">SME Loan (₦500,001 - ₦5,000,000)</option>
            <option value="Agricultural">Agricultural Loan</option>
            <option value="Emergency">Emergency Loan</option>
          </select>
        </FormField>
        <FormField label="Loan Purpose" required error={errors.loanPurpose}>
          <select name="loanPurpose" value={data.loanPurpose || ""} onChange={handle} className={inputClass("loanPurpose")}>
            <option value="">Select purpose</option>
            <option>Stock / Inventory Purchase</option>
            <option>Equipment Purchase</option>
            <option>Working Capital</option>
            <option>Business Expansion</option>
            <option>Farm Inputs</option>
            <option>Vehicle Purchase</option>
            <option>Shop Rental / Renovation</option>
            <option>Other</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Loan Amount (₦)" required error={errors.loanAmount}>
          <input type="number" name="loanAmount" value={data.loanAmount || ""} onChange={handle} className={inputClass("loanAmount")} placeholder="e.g. 250000" min="10000" max="5000000" />
        </FormField>
        <FormField label="Repayment Tenure" required error={errors.tenure}>
          <select name="tenure" value={data.tenure || ""} onChange={handle} className={inputClass("tenure")}>
            <option value="">Select tenure</option>
            <option value="3">3 months</option>
            <option value="6">6 months</option>
            <option value="9">9 months</option>
            <option value="12">12 months</option>
            <option value="18">18 months</option>
            <option value="24">24 months</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Interest Rate (%)" required error={errors.interestRate} hint="Monthly interest rate">
          <select name="interestRate" value={data.interestRate || ""} onChange={handle} className={inputClass("interestRate")}>
            <option value="">Select rate</option>
            <option value="3">3% per month</option>
            <option value="4">4% per month</option>
            <option value="5">5% per month</option>
          </select>
        </FormField>
        <FormField label="Repayment Frequency" error={errors.repaymentFrequency}>
          <select name="repaymentFrequency" value={data.repaymentFrequency || ""} onChange={handle} className={inputClass("repaymentFrequency")}>
            <option value="">Select frequency</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Quarterly</option>
          </select>
        </FormField>
      </div>

      <FormField label="Collateral / Guarantor" error={errors.collateral} hint="Describe any collateral or guarantor if available">
        <textarea name="collateral" value={data.collateral || ""} onChange={handle} rows={2} className={inputClass("collateral")} placeholder="e.g. Personal guarantor — Ade Olu, or shop equipment as collateral" />
      </FormField>

      {/* Live Repayment Calculator */}
      {monthlyPayment > 0 && (
        <div className="bg-green-50 border border-green-100 rounded-xl p-4">
          <p className="text-xs font-semibold text-oya-green mb-3 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Live Repayment Estimate
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3 text-center">
              <p className="text-xs text-oya-muted mb-1">Monthly Payment</p>
              <p className="text-sm font-bold text-oya-green">{formatFullCurrency(Math.round(monthlyPayment))}</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center">
              <p className="text-xs text-oya-muted mb-1">Total Repayment</p>
              <p className="text-sm font-bold text-oya-dark">{formatFullCurrency(Math.round(monthlyPayment * parseInt(data.tenure)))}</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center">
              <p className="text-xs text-oya-muted mb-1">Total Interest</p>
              <p className="text-sm font-bold text-orange-600">{formatFullCurrency(Math.round((monthlyPayment * parseInt(data.tenure)) - parseFloat(data.loanAmount)))}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}