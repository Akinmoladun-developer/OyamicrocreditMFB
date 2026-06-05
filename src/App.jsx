import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import LoginPage from "./pages/auth/LoginPage";
import Dashboard from "./pages/dashboard/Dashboard";
import NewLoanApplication from "./pages/loans/NewLoanApplication";
import AllLoans from "./pages/loans/AllLoans";
import LoanDetail from "./pages/loans/LoanDetail";
import PendingLoans from "./pages/loans/PendingLoans";
import Disbursements from "./pages/disbursements/Disbursements";
import Repayments from "./pages/repayments/Repayments";
import OverdueLoans from "./pages/repayments/OverdueLoans";
import Reports from "./pages/reports/Reports";
import Customers from "./pages/customers/Customers";
import Settings from "./pages/settings/Settings";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          {/* Loans */}
          <Route path="/loans" element={<ProtectedRoute><AllLoans /></ProtectedRoute>} />
          <Route path="/loans/new" element={<ProtectedRoute><NewLoanApplication /></ProtectedRoute>} />
          <Route path="/loans/pending" element={<ProtectedRoute><PendingLoans /></ProtectedRoute>} />
          <Route path="/loans/:id" element={<ProtectedRoute><LoanDetail /></ProtectedRoute>} />

          {/* Operations */}
          <Route path="/disbursements" element={<ProtectedRoute><Disbursements /></ProtectedRoute>} />
          <Route path="/repayments" element={<ProtectedRoute><Repayments /></ProtectedRoute>} />
          <Route path="/overdue" element={<ProtectedRoute><OverdueLoans /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;