import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import StepIndicator from "../../components/ui/StepIndicator";
import Step1Personal from "./steps/Step1Personal";
import Step2Business from "./steps/Step2Business";
import Step3LoanDetails from "./steps/Step3LoanDetails";
import Step4Documents from "./steps/Step4Documents";
import Step5Review from "./steps/Step5Review";

const STEPS = ["Personal Info", "Business Info", "Loan Details", "Documents", "Review"];

const validate = (step, data) => {
  const errors = {};
  if (step === 1) {
    if (!data.firstName) errors.firstName = "First name is required";
    if (!data.lastName) errors.lastName = "Last name is required";
    if (!data.phone) errors.phone = "Phone number is required";
    if (!data.dob) errors.dob = "Date of birth is required";
    if (!data.gender) errors.gender = "Gender is required";
    if (!data.address) errors.address = "Address is required";
    if (!data.state) errors.state = "State is required";
    if (!data.bvn || data.bvn.length !== 11) errors.bvn = "BVN must be 11 digits";
  }
  if (step === 2) {
    if (!data.businessName) errors.businessName = "Business name is required";
    if (!data.businessType) errors.businessType = "Business type is required";
    if (!data.industry) errors.industry = "Industry is required";
    if (!data.yearsInOperation) errors.yearsInOperation = "Years in operation is required";
    if (!data.businessAddress) errors.businessAddress = "Business address is required";
    if (!data.monthlyRevenue) errors.monthlyRevenue = "Monthly revenue is required";
  }
  if (step === 3) {
    if (!data.loanType) errors.loanType = "Loan type is required";
    if (!data.loanPurpose) errors.loanPurpose = "Loan purpose is required";
    if (!data.loanAmount) errors.loanAmount = "Loan amount is required";
    if (!data.tenure) errors.tenure = "Tenure is required";
    if (!data.interestRate) errors.interestRate = "Interest rate is required";
  }
  return errors;
};

export default function NewLoanApplication() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    personal: {},
    business: {},
    loan: {},
    documents: {},
  });

  const updateSection = (section) => (data) => {
    setFormData((prev) => ({ ...prev, [section]: data }));
  };

  const handleNext = () => {
    const sectionMap = { 1: "personal", 2: "business", 3: "loan" };
    const section = sectionMap[currentStep];
    if (section) {
      const errs = validate(currentStep, formData[section]);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }
    }
    setErrors({});
    setCurrentStep((s) => Math.min(s + 1, STEPS.length));
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    const loanId = `LN-2026-${String(Math.floor(Math.random() * 900) + 100)}`;
    return (
      <AppLayout>
        <div className="max-w-lg mx-auto mt-16 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-oya-dark mb-2">Application Submitted!</h1>
          <p className="text-oya-muted text-sm mb-2">Loan application has been successfully submitted for review.</p>
          <p className="text-oya-green font-bold text-lg mb-6">{loanId}</p>
          <div className="bg-gray-50 rounded-xl p-4 text-left mb-6 space-y-2">
            <p className="text-xs text-oya-muted font-medium">What happens next:</p>
            {["Loan officer reviews the application within 24 hours", "Credit assessment and document verification", "Manager approval for loans above ₦500,000", "Disbursement within 3-5 business days upon approval"].map((step, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-5 h-5 bg-oya-green text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">{i + 1}</div>
                <p className="text-xs text-oya-dark">{step}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate("/dashboard")} className="px-5 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              Back to Dashboard
            </button>
            <button onClick={() => navigate("/loans")} className="px-5 py-2 text-sm bg-oya-green text-white rounded-lg hover:bg-green-800 transition">
              View All Loans
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-oya-dark">New Loan Application</h1>
          <p className="text-sm text-oya-muted mt-0.5">Complete all steps to submit a loan application</p>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={STEPS} currentStep={currentStep} />

        {/* Form Card */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-4">
          {currentStep === 1 && <Step1Personal data={formData.personal} onChange={updateSection("personal")} errors={errors} />}
          {currentStep === 2 && <Step2Business data={formData.business} onChange={updateSection("business")} errors={errors} />}
          {currentStep === 3 && <Step3LoanDetails data={formData.loan} onChange={updateSection("loan")} errors={errors} />}
          {currentStep === 4 && <Step4Documents data={formData} onChange={(d) => setFormData(d)} />}
          {currentStep === 5 && <Step5Review data={formData} />}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-5 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <span className="text-xs text-oya-muted">Step {currentStep} of {STEPS.length}</span>

          {currentStep < STEPS.length ? (
            <button onClick={handleNext} className="flex items-center gap-2 px-5 py-2 text-sm bg-oya-green hover:bg-green-800 text-white rounded-lg transition">
              Next Step
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button onClick={handleSubmit} className="flex items-center gap-2 px-6 py-2 text-sm bg-oya-green hover:bg-green-800 text-white rounded-lg font-medium transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Submit Application
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}