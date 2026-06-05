export const kpiData = {
  totalApplications: 1284,
  totalDisbursed: 48600000,
  repaymentRate: 91.3,
  nplRatio: 4.7,
  activeLoans: 873,
  pendingReview: 47,
  overdueLoans: 61,
  collectedThisMonth: 12400000,
};

export const monthlyDisbursements = [
  { month: "Jan", disbursed: 6200000, collected: 5800000 },
  { month: "Feb", disbursed: 7100000, collected: 6500000 },
  { month: "Mar", disbursed: 5800000, collected: 5400000 },
  { month: "Apr", disbursed: 8300000, collected: 7600000 },
  { month: "May", disbursed: 9200000, collected: 8100000 },
  { month: "Jun", disbursed: 7600000, collected: 7000000 },
  { month: "Jul", disbursed: 8900000, collected: 8200000 },
  { month: "Aug", disbursed: 10200000, collected: 9300000 },
  { month: "Sep", disbursed: 9700000, collected: 8800000 },
  { month: "Oct", disbursed: 11100000, collected: 10200000 },
  { month: "Nov", disbursed: 10500000, collected: 9600000 },
  { month: "Dec", disbursed: 12400000, collected: 11000000 },
];

export const loansByIndustry = [
  { name: "Trading", value: 40, color: "#2E7D32" },
  { name: "Commerce", value: 24, color: "#66BB6A" },
  { name: "Manufacturing", value: 17, color: "#F9A825" },
  { name: "Agriculture", value: 11, color: "#1565C0" },
  { name: "Transport", value: 8, color: "#C62828" },
];

export const recentApplications = [
  {
    id: "LN-2026-001",
    applicant: "Chioma Obi",
    business: "Trading",
    branch: "Lagos Island",
    amount: 250000,
    type: "Micro",
    status: "approved",
    date: "2026-10-24",
    officer: "Emeka Nwosu",
  },
  {
    id: "LN-2026-002",
    applicant: "Babatunde Eze",
    business: "Manufacturing",
    branch: "Surulere",
    amount: 500000,
    type: "SME",
    status: "pending",
    date: "2026-03-24",
    officer: "Emeka Nwosu",
  },
  {
    id: "LN-2026-003",
    applicant: "Ngozi Adeyemi",
    business: "Commerce",
    branch: "Ikeja",
    amount: 150000,
    type: "Micro",
    status: "review",
    date: "2026-01-23",
    officer: "Funke Balogun",
  },
  {
    id: "LN-2026-004",
    applicant: "Emeka Okafor",
    business: "Agriculture",
    branch: "Badagry",
    amount: 800000,
    type: "SME",
    status: "disbursed",
    date: "2026-02-05",
    officer: "Funke Balogun",
  },
  {
    id: "LN-2026-005",
    applicant: "Aisha Musa",
    business: "Services",
    branch: "Victoria Island",
    amount: 100000,
    type: "Micro",
    status: "rejected",
    date: "2026-05-22",
    officer: "Emeka Nwosu",
  },
  {
    id: "LN-2026-006",
    applicant: "Kemi Lawson",
    business: "Trading",
    branch: "Yaba",
    amount: 350000,
    type: "SME",
    status: "approved",
    date: "2026-05-22",
    officer: "Funke Balogun",
  },
  {
    id: "LN-2026-007",
    applicant: "Tunde Bakare",
    business: "Transport",
    branch: "Oshodi",
    amount: 600000,
    type: "SME",
    status: "pending",
    date: "2026-05-21",
    officer: "Emeka Nwosu",
  },
];

export const repaymentTrend = [
  { month: "Jan", rate: 88.2 },
  { month: "Feb", rate: 89.5 },
  { month: "Mar", rate: 87.8 },
  { month: "Apr", rate: 90.1 },
  { month: "May", rate: 91.3 },
  { month: "Jun", rate: 90.8 },
  { month: "Jul", rate: 92.1 },
  { month: "Aug", rate: 91.7 },
  { month: "Sep", rate: 93.0 },
  { month: "Oct", rate: 92.4 },
  { month: "Nov", rate: 91.9 },
  { month: "Dec", rate: 93.5 },
];

export const branchPerformance = [
  { branch: "Lagos Island", loans: 312, disbursed: 14200000, collected: 13100000 },
  { branch: "Ikeja", loans: 278, disbursed: 11800000, collected: 10900000 },
  { branch: "Surulere", loans: 201, disbursed: 9200000, collected: 8400000 },
  { branch: "Yaba", loans: 187, disbursed: 7600000, collected: 6900000 },
  { branch: "Badagry", loans: 143, disbursed: 5800000, collected: 5200000 },
];

export const allLoans = [
  { id: "LN-2026-001", applicant: "Chioma Obi", business: "Trading", branch: "Lagos Island", amount: 250000, type: "Micro", status: "approved", date: "2026-05-24", officer: "Emeka Nwosu", creditScore: 78, purpose: "Stock purchase" },
  { id: "LN-2026-002", applicant: "Babatunde Eze", business: "Manufacturing", branch: "Surulere", amount: 500000, type: "SME", status: "pending", date: "2026-05-24", officer: "Emeka Nwosu", creditScore: 65, purpose: "Equipment purchase" },
  { id: "LN-2026-003", applicant: "Ngozi Adeyemi", business: "Commerce", branch: "Ikeja", amount: 150000, type: "Micro", status: "review", date: "2026-05-23", officer: "Funke Balogun", creditScore: 72, purpose: "Working capital" },
  { id: "LN-2026-004", applicant: "Emeka Okafor", business: "Agriculture", branch: "Badagry", amount: 800000, type: "SME", status: "disbursed", date: "2026-05-23", officer: "Funke Balogun", creditScore: 81, purpose: "Farm expansion" },
  { id: "LN-2026-005", applicant: "Aisha Musa", business: "Services", branch: "Victoria Island", amount: 100000, type: "Micro", status: "rejected", date: "2026-05-22", officer: "Emeka Nwosu", creditScore: 45, purpose: "Shop rental" },
  { id: "LN-2026-006", applicant: "Kemi Lawson", business: "Trading", branch: "Yaba", amount: 350000, type: "SME", status: "approved", date: "2026-05-22", officer: "Funke Balogun", creditScore: 76, purpose: "Inventory expansion" },
  { id: "LN-2026-007", applicant: "Tunde Bakare", business: "Transport", branch: "Oshodi", amount: 600000, type: "SME", status: "pending", date: "2026-05-21", officer: "Emeka Nwosu", creditScore: 69, purpose: "Vehicle purchase" },
  { id: "LN-2026-008", applicant: "Fatima Abdullahi", business: "Agriculture", branch: "Badagry", amount: 200000, type: "Micro", status: "approved", date: "2026-05-20", officer: "Funke Balogun", creditScore: 74, purpose: "Crop financing" },
  { id: "LN-2026-009", applicant: "Seun Oladipo", business: "Construction", branch: "Ikeja", amount: 1200000, type: "SME", status: "review", date: "2026-05-20", officer: "Emeka Nwosu", creditScore: 83, purpose: "Project financing" },
  { id: "LN-2026-010", applicant: "Grace Nnaji", business: "Commerce", branch: "Lagos Island", amount: 450000, type: "SME", status: "disbursed", date: "2026-05-19", officer: "Funke Balogun", creditScore: 79, purpose: "Business expansion" },
];

export const loanActivities = {
  "LN-2026-001": [
    { action: "Application Submitted", user: "Emeka Nwosu", role: "Loan Officer", date: "2026-05-24 09:14", note: "Application received and logged." },
    { action: "Documents Verified", user: "Emeka Nwosu", role: "Loan Officer", date: "2026-05-24 11:32", note: "All required documents verified successfully." },
    { action: "Credit Assessment Done", user: "Emeka Nwosu", role: "Loan Officer", date: "2026-05-24 13:05", note: "Credit score: 78/100. Recommended for approval." },
    { action: "Application Approved", user: "Funke Balogun", role: "Manager", date: "2026-05-24 15:20", note: "Approved. Amount: ₦250,000 at 4% for 6 months." },
  ],
  "LN-2026-002": [
    { action: "Application Submitted", user: "Emeka Nwosu", role: "Loan Officer", date: "2026-05-24 10:00", note: "Application received and logged." },
    { action: "Documents Verified", user: "Emeka Nwosu", role: "Loan Officer", date: "2026-05-24 14:00", note: "Bank statement under review." },
  ],
  "LN-2026-003": [
    { action: "Application Submitted", user: "Funke Balogun", role: "Manager", date: "2026-05-23 08:45", note: "Application received and logged." },
    { action: "Sent for Review", user: "Funke Balogun", role: "Manager", date: "2026-05-23 10:10", note: "Escalated for secondary review due to loan size." },
  ],
};

export const loanDetails = {
  "LN-2026-001": {
    personal: { firstName: "Chioma", lastName: "Obi", phone: "+234 801 234 5678", email: "chioma@email.com", dob: "1990-03-15", gender: "Female", address: "12 Broad Street, Lagos Island", state: "Lagos", bvn: "12345678901", maritalStatus: "Married" },
    business: { businessName: "Chioma General Stores", businessType: "Sole Proprietorship", industry: "Trading", yearsInOperation: "3 - 5 years", businessAddress: "15 Apongbon Street, Lagos Island", monthlyRevenue: "450000", monthlyExpenses: "200000", employees: "2 - 5" },
    loan: { loanType: "Micro", loanPurpose: "Stock / Inventory Purchase", loanAmount: "250000", tenure: "6", interestRate: "4", repaymentFrequency: "Monthly", collateral: "Personal guarantor — Mr. Ade Obi" },
  },
  "LN-2026-002": {
    personal: { firstName: "Babatunde", lastName: "Eze", phone: "+234 802 345 6789", email: "babatunde@email.com", dob: "1985-07-22", gender: "Male", address: "45 Ojuelegba Road, Surulere", state: "Lagos", bvn: "23456789012", maritalStatus: "Married" },
    business: { businessName: "Eze Manufacturing Ltd", businessType: "Limited Liability Company", industry: "Manufacturing", yearsInOperation: "6 - 10 years", businessAddress: "22 Industrial Avenue, Surulere", monthlyRevenue: "1200000", monthlyExpenses: "800000", employees: "11 - 20" },
    loan: { loanType: "SME", loanPurpose: "Equipment Purchase", loanAmount: "500000", tenure: "12", interestRate: "3", repaymentFrequency: "Monthly", collateral: "Equipment as collateral" },
  },
};

export const disbursements = [
  { id: "DSB-2026-001", loanId: "LN-2026-001", applicant: "Chioma Obi", branch: "Lagos Island", amount: 250000, method: "Bank Transfer", accountNumber: "0123456789", bankName: "First Bank", disbursedBy: "Funke Balogun", date: "2026-05-24", status: "completed" },
  { id: "DSB-2026-002", loanId: "LN-2026-004", applicant: "Emeka Okafor", branch: "Badagry", amount: 800000, method: "Bank Transfer", accountNumber: "9876543210", bankName: "GTBank", disbursedBy: "Funke Balogun", date: "2026-05-23", status: "completed" },
  { id: "DSB-2026-003", loanId: "LN-2026-006", applicant: "Kemi Lawson", branch: "Yaba", amount: 350000, method: "Mobile Money", accountNumber: "0801234567", bankName: "OPay", disbursedBy: "Emeka Nwosu", date: "2026-05-22", status: "completed" },
  { id: "DSB-2026-004", loanId: "LN-2026-008", applicant: "Fatima Abdullahi", branch: "Badagry", amount: 200000, method: "Bank Transfer", accountNumber: "1122334455", bankName: "Access Bank", disbursedBy: "Funke Balogun", date: "2026-05-20", status: "completed" },
  { id: "DSB-2026-005", loanId: "LN-2026-010", applicant: "Grace Nnaji", branch: "Lagos Island", amount: 450000, method: "Bank Transfer", accountNumber: "5544332211", bankName: "Zenith Bank", disbursedBy: "Emeka Nwosu", date: "2026-05-19", status: "completed" },
  { id: "DSB-2026-006", loanId: "LN-2026-002", applicant: "Babatunde Eze", branch: "Surulere", amount: 500000, method: "Bank Transfer", accountNumber: "6677889900", bankName: "UBA", disbursedBy: "Funke Balogun", date: "2026-05-25", status: "pending" },
];

export const repaymentSchedules = {
  "LN-2026-001": {
    loanId: "LN-2026-001",
    applicant: "Chioma Obi",
    principal: 250000,
    interestRate: 4,
    tenure: 6,
    startDate: "2026-06-01",
    installments: [
      { no: 1, dueDate: "2026-06-01", principal: 37500, interest: 10000, total: 47500, balance: 212500, status: "paid", paidDate: "2026-05-31" },
      { no: 2, dueDate: "2026-07-01", principal: 37500, interest: 8500, total: 46000, balance: 175000, status: "paid", paidDate: "2026-07-01" },
      { no: 3, dueDate: "2026-08-01", principal: 37500, interest: 7000, total: 44500, balance: 137500, status: "due", paidDate: null },
      { no: 4, dueDate: "2026-09-01", principal: 37500, interest: 5500, total: 43000, balance: 100000, status: "upcoming", paidDate: null },
      { no: 5, dueDate: "2026-10-01", principal: 37500, interest: 4000, total: 41500, balance: 62500, status: "upcoming", paidDate: null },
      { no: 6, dueDate: "2026-11-01", principal: 37500, interest: 2500, total: 40000, balance: 0, status: "upcoming", paidDate: null },
    ],
  },
  "LN-2026-004": {
    loanId: "LN-2026-004",
    applicant: "Emeka Okafor",
    principal: 800000,
    interestRate: 3,
    tenure: 12,
    startDate: "2026-06-01",
    installments: [
      { no: 1, dueDate: "2026-06-01", principal: 60000, interest: 24000, total: 84000, balance: 740000, status: "paid", paidDate: "2026-05-31" },
      { no: 2, dueDate: "2026-07-01", principal: 60000, interest: 22200, total: 82200, balance: 680000, status: "overdue", paidDate: null },
      { no: 3, dueDate: "2026-08-01", principal: 60000, interest: 20400, total: 80400, balance: 620000, status: "upcoming", paidDate: null },
      { no: 4, dueDate: "2026-09-01", principal: 60000, interest: 18600, total: 78600, balance: 560000, status: "upcoming", paidDate: null },
      { no: 5, dueDate: "2026-10-01", principal: 60000, interest: 16800, total: 76800, balance: 500000, status: "upcoming", paidDate: null },
      { no: 6, dueDate: "2026-11-01", principal: 60000, interest: 15000, total: 75000, balance: 440000, status: "upcoming", paidDate: null },
    ],
  },
};

export const overdueLoans = [
  { id: "LN-2026-004", applicant: "Emeka Okafor", business: "Agriculture", branch: "Badagry", officer: "Funke Balogun", phone: "+234 803 456 7890", loanAmount: 800000, overdueAmount: 82200, daysOverdue: 24, missedInstallments: 1, totalInstallments: 12, lastPaymentDate: "2026-05-31", status: "overdue" },
  { id: "LN-2026-007", applicant: "Tunde Bakare", business: "Transport", branch: "Oshodi", officer: "Emeka Nwosu", phone: "+234 804 567 8901", loanAmount: 600000, overdueAmount: 156000, daysOverdue: 45, missedInstallments: 2, totalInstallments: 12, lastPaymentDate: "2026-04-10", status: "overdue" },
  { id: "LN-2026-009", applicant: "Seun Oladipo", business: "Construction", branch: "Ikeja", officer: "Emeka Nwosu", phone: "+234 805 678 9012", loanAmount: 1200000, overdueAmount: 264000, daysOverdue: 67, missedInstallments: 3, totalInstallments: 18, lastPaymentDate: "2026-03-19", status: "overdue" },
  { id: "LN-2026-005", applicant: "Aisha Musa", business: "Services", branch: "Victoria Island", officer: "Emeka Nwosu", phone: "+234 806 789 0123", loanAmount: 100000, overdueAmount: 47500, daysOverdue: 12, missedInstallments: 1, totalInstallments: 3, lastPaymentDate: "2026-05-13", status: "overdue" },
];


export const customers = [
  { id: "CUS-001", name: "Chioma Obi", phone: "+234 801 234 5678", email: "chioma@email.com", business: "Chioma General Stores", industry: "Trading", branch: "Lagos Island", totalLoans: 2, activeLoans: 1, totalBorrowed: 450000, repaymentRate: 95, joinDate: "2024-03-15", status: "active" },
  { id: "CUS-002", name: "Babatunde Eze", phone: "+234 802 345 6789", email: "babatunde@email.com", business: "Eze Manufacturing Ltd", industry: "Manufacturing", branch: "Surulere", totalLoans: 1, activeLoans: 1, totalBorrowed: 500000, repaymentRate: 88, joinDate: "2025-01-20", status: "active" },
  { id: "CUS-003", name: "Ngozi Adeyemi", phone: "+234 803 456 7890", email: "ngozi@email.com", business: "Ngozi Commerce Hub", industry: "Commerce", branch: "Ikeja", totalLoans: 3, activeLoans: 0, totalBorrowed: 720000, repaymentRate: 92, joinDate: "2023-07-10", status: "active" },
  { id: "CUS-004", name: "Emeka Okafor", phone: "+234 804 567 8901", email: "emeka@email.com", business: "Okafor Farms", industry: "Agriculture", branch: "Badagry", totalLoans: 2, activeLoans: 1, totalBorrowed: 1200000, repaymentRate: 78, joinDate: "2024-09-05", status: "watchlist" },
  { id: "CUS-005", name: "Aisha Musa", phone: "+234 805 678 9012", email: "aisha@email.com", business: "Aisha Services", industry: "Services", branch: "Victoria Island", totalLoans: 1, activeLoans: 0, totalBorrowed: 100000, repaymentRate: 60, joinDate: "2025-03-01", status: "defaulted" },
  { id: "CUS-006", name: "Kemi Lawson", phone: "+234 806 789 0123", email: "kemi@email.com", business: "Kemi Traders", industry: "Trading", branch: "Yaba", totalLoans: 4, activeLoans: 1, totalBorrowed: 980000, repaymentRate: 97, joinDate: "2023-02-14", status: "active" },
  { id: "CUS-007", name: "Tunde Bakare", phone: "+234 807 890 1234", email: "tunde@email.com", business: "Bakare Transport", industry: "Transport", branch: "Oshodi", totalLoans: 2, activeLoans: 1, totalBorrowed: 1100000, repaymentRate: 65, joinDate: "2024-06-18", status: "watchlist" },
  { id: "CUS-008", name: "Fatima Abdullahi", phone: "+234 808 901 2345", email: "fatima@email.com", business: "Fatima Agro", industry: "Agriculture", branch: "Badagry", totalLoans: 3, activeLoans: 1, totalBorrowed: 650000, repaymentRate: 94, joinDate: "2023-11-22", status: "active" },
  { id: "CUS-009", name: "Seun Oladipo", phone: "+234 809 012 3456", email: "seun@email.com", business: "Oladipo Constructions", industry: "Construction", branch: "Ikeja", totalLoans: 1, activeLoans: 1, totalBorrowed: 1200000, repaymentRate: 55, joinDate: "2025-02-10", status: "defaulted" },
  { id: "CUS-010", name: "Grace Nnaji", phone: "+234 810 123 4567", email: "grace@email.com", business: "Grace Commerce", industry: "Commerce", branch: "Lagos Island", totalLoans: 5, activeLoans: 1, totalBorrowed: 1850000, repaymentRate: 98, joinDate: "2022-08-30", status: "active" },
];

export const reportData = {
  summary: {
    totalPortfolio: 48600000,
    totalBorrowers: 1284,
    activeBorrowers: 873,
    avgLoanSize: 285000,
    avgTenure: 9,
    avgInterestRate: 3.8,
    totalInterestEarned: 8240000,
    totalWriteOff: 1200000,
  },
  quarterlyDisbursements: [
    { quarter: "Q1 2025", amount: 9800000, loans: 89 },
    { quarter: "Q2 2025", amount: 11200000, loans: 104 },
    { quarter: "Q3 2025", amount: 13400000, loans: 121 },
    { quarter: "Q4 2025", amount: 14100000, loans: 138 },
    { quarter: "Q1 2026", amount: 15200000, loans: 152 },
  ],
  industryBreakdown: [
    { industry: "Trading", loans: 514, amount: 19440000, npl: 3.2 },
    { industry: "Commerce", loans: 308, amount: 11664000, npl: 4.1 },
    { industry: "Manufacturing", loans: 218, amount: 8262000, npl: 5.8 },
    { industry: "Agriculture", loans: 141, amount: 5346000, npl: 6.2 },
    { industry: "Transport", loans: 103, amount: 3888000, npl: 7.1 },
  ],
  branchSummary: [
    { branch: "Lagos Island", officers: 4, borrowers: 312, disbursed: 14200000, collected: 13100000, npl: 3.8 },
    { branch: "Ikeja", officers: 3, borrowers: 278, disbursed: 11800000, collected: 10900000, npl: 4.2 },
    { branch: "Surulere", officers: 3, borrowers: 201, disbursed: 9200000, collected: 8400000, npl: 5.1 },
    { branch: "Yaba", officers: 2, borrowers: 187, disbursed: 7600000, collected: 6900000, npl: 4.9 },
    { branch: "Badagry", officers: 2, borrowers: 143, disbursed: 5800000, collected: 5200000, npl: 6.3 },
  ],
};