import FormField from "../../../components/ui/FormField";

const industries = ["Trading", "Commerce", "Manufacturing", "Agriculture", "Transport", "Construction", "Services", "Technology", "Education", "Healthcare"];

export default function Step2Business({ data, onChange, errors }) {
  const handle = (e) => onChange({ ...data, [e.target.name]: e.target.value });

  const inputClass = (field) =>
    `w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent transition
    ${errors[field] ? "border-red-300 bg-red-50" : "border-gray-200"}`;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-oya-dark">Business Information</h2>
        <p className="text-sm text-oya-muted mt-0.5">Tell us about the applicant's business</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Business Name" required error={errors.businessName}>
          <input name="businessName" value={data.businessName || ""} onChange={handle} className={inputClass("businessName")} placeholder="e.g. Chioma General Stores" />
        </FormField>
        <FormField label="Business Type" required error={errors.businessType}>
          <select name="businessType" value={data.businessType || ""} onChange={handle} className={inputClass("businessType")}>
            <option value="">Select type</option>
            <option>Sole Proprietorship</option>
            <option>Partnership</option>
            <option>Limited Liability Company</option>
            <option>Cooperative</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Industry" required error={errors.industry}>
          <select name="industry" value={data.industry || ""} onChange={handle} className={inputClass("industry")}>
            <option value="">Select industry</option>
            {industries.map(i => <option key={i}>{i}</option>)}
          </select>
        </FormField>
        <FormField label="Years in Operation" required error={errors.yearsInOperation}>
          <select name="yearsInOperation" value={data.yearsInOperation || ""} onChange={handle} className={inputClass("yearsInOperation")}>
            <option value="">Select range</option>
            <option>Less than 1 year</option>
            <option>1 - 2 years</option>
            <option>3 - 5 years</option>
            <option>6 - 10 years</option>
            <option>Over 10 years</option>
          </select>
        </FormField>
      </div>

      <FormField label="Business Address" required error={errors.businessAddress}>
        <textarea name="businessAddress" value={data.businessAddress || ""} onChange={handle} rows={2} className={inputClass("businessAddress")} placeholder="Business location / shop address" />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Monthly Revenue (₦)" required error={errors.monthlyRevenue} hint="Approximate average monthly income">
          <input type="number" name="monthlyRevenue" value={data.monthlyRevenue || ""} onChange={handle} className={inputClass("monthlyRevenue")} placeholder="e.g. 500000" />
        </FormField>
        <FormField label="Monthly Expenses (₦)" error={errors.monthlyExpenses}>
          <input type="number" name="monthlyExpenses" value={data.monthlyExpenses || ""} onChange={handle} className={inputClass("monthlyExpenses")} placeholder="e.g. 200000" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Number of Employees" error={errors.employees}>
          <select name="employees" value={data.employees || ""} onChange={handle} className={inputClass("employees")}>
            <option value="">Select range</option>
            <option>Just me</option>
            <option>2 - 5</option>
            <option>6 - 10</option>
            <option>11 - 20</option>
            <option>Over 20</option>
          </select>
        </FormField>
        <FormField label="CAC Registration Number" error={errors.cacNumber} hint="Leave blank if not registered">
          <input name="cacNumber" value={data.cacNumber || ""} onChange={handle} className={inputClass("cacNumber")} placeholder="RC000000" />
        </FormField>
      </div>
    </div>
  );
}