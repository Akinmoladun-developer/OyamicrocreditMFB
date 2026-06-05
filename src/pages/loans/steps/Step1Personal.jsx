import FormField from "../../../components/ui/FormField";

export default function Step1Personal({ data, onChange, errors }) {
  const handle = (e) => onChange({ ...data, [e.target.name]: e.target.value });

  const inputClass = (field) =>
    `w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent transition
    ${errors[field] ? "border-red-300 bg-red-50" : "border-gray-200"}`;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-oya-dark">Personal Information</h2>
        <p className="text-sm text-oya-muted mt-0.5">Provide the applicant's personal details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="First Name" required error={errors.firstName}>
          <input name="firstName" value={data.firstName || ""} onChange={handle} className={inputClass("firstName")} placeholder="e.g. Chioma" />
        </FormField>
        <FormField label="Last Name" required error={errors.lastName}>
          <input name="lastName" value={data.lastName || ""} onChange={handle} className={inputClass("lastName")} placeholder="e.g. Obi" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Date of Birth" required error={errors.dob}>
          <input type="date" name="dob" value={data.dob || ""} onChange={handle} className={inputClass("dob")} />
        </FormField>
        <FormField label="Gender" required error={errors.gender}>
          <select name="gender" value={data.gender || ""} onChange={handle} className={inputClass("gender")}>
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Phone Number" required error={errors.phone} hint="Include country code e.g. +234">
          <input name="phone" value={data.phone || ""} onChange={handle} className={inputClass("phone")} placeholder="+234 801 234 5678" />
        </FormField>
        <FormField label="Email Address" error={errors.email}>
          <input type="email" name="email" value={data.email || ""} onChange={handle} className={inputClass("email")} placeholder="applicant@email.com" />
        </FormField>
      </div>

      <FormField label="Residential Address" required error={errors.address}>
        <textarea name="address" value={data.address || ""} onChange={handle} rows={2} className={inputClass("address")} placeholder="House number, street, area, state" />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="State of Origin" required error={errors.state}>
          <select name="state" value={data.state || ""} onChange={handle} className={inputClass("state")}>
            <option value="">Select state</option>
            {["Lagos", "Abuja", "Rivers", "Kano", "Ogun", "Oyo", "Anambra", "Imo", "Delta", "Enugu"].map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Marital Status" error={errors.maritalStatus}>
          <select name="maritalStatus" value={data.maritalStatus || ""} onChange={handle} className={inputClass("maritalStatus")}>
            <option value="">Select status</option>
            <option>Single</option>
            <option>Married</option>
            <option>Divorced</option>
            <option>Widowed</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="BVN" required error={errors.bvn} hint="11-digit Bank Verification Number">
          <input name="bvn" value={data.bvn || ""} onChange={handle} maxLength={11} className={inputClass("bvn")} placeholder="00000000000" />
        </FormField>
        <FormField label="NIN" error={errors.nin} hint="11-digit National Identity Number">
          <input name="nin" value={data.nin || ""} onChange={handle} maxLength={11} className={inputClass("nin")} placeholder="00000000000" />
        </FormField>
      </div>
    </div>
  );
}