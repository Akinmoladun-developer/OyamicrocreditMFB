export default function StepIndicator({ steps, currentStep }) {
  return (
    <div className="flex items-center justify-between w-full mb-8">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={step} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all
                ${isCompleted ? "bg-oya-green text-white"
                  : isActive ? "bg-oya-green text-white ring-4 ring-green-100"
                  : "bg-gray-100 text-oya-muted"}`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : stepNum}
              </div>
              <span className={`text-xs mt-1.5 font-medium whitespace-nowrap
                ${isActive ? "text-oya-green" : isCompleted ? "text-oya-green" : "text-oya-muted"}`}>
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-4 transition-all
                ${isCompleted ? "bg-oya-green" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}