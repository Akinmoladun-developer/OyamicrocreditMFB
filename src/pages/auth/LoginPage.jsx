import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const success = login(email, password);
      if (success) navigate("/dashboard");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-oya-gray flex">

      {/* For Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-oya-green flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-oya-lime rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <div>
              <p className="text-white font-semibold text-lg leading-none">OyaMicroCredit</p>
              <p className="text-green-300 text-xs">Loan Origination System</p>
            </div>
          </div>
          <h1 className="text-white text-4xl font-bold leading-tight mb-6">
            Empowering small businesses across Nigeria
          </h1>
          <p className="text-green-200 text-base leading-relaxed">
            Manage loan applications, track repayments, and grow your portfolio — all in one place.
          </p>
        </div>

        {/* For Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Loans Disbursed", value: "₦2.4B+" },
            { label: "Active Borrowers", value: "18,000+" },
            { label: "Repayment Rate", value: "91.3%" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 rounded-xl p-4">
              <p className="text-white font-bold text-xl">{stat.value}</p>
              <p className="text-green-200 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* For Right Panel — Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 bg-oya-green rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">O</span>
            </div>
            <div>
              <p className="font-semibold text-oya-dark">OyaMicroCredit</p>
              <p className="text-oya-muted text-xs">Loan Origination System</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-oya-dark mb-1">Welcome back</h2>
          <p className="text-oya-muted text-sm mb-8">Sign in to your account to continue</p>

          {/* This is For Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-6 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* This is For Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-oya-dark mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@oyacredit.ng"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-oya-dark mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-oya-green focus:border-transparent transition pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-oya-muted hover:text-oya-dark"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-oya-green hover:bg-green-800 text-white font-medium py-2.5 rounded-lg text-sm transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Signing in...
                </>
              ) : "Sign in"}
            </button>
          </form>

          {/* Test credentials hint */}
          <div className="mt-8 bg-gray-50 border border-gray-100 rounded-lg p-4">
            <p className="text-xs font-medium text-oya-muted mb-2">Test credentials:</p>
            <div className="space-y-1">
              {[
                { role: "Admin", email: "admin@oyacredit.ng", pass: "admin123" },
                { role: "Loan Officer", email: "officer@oyacredit.ng", pass: "officer123" },
                { role: "Manager", email: "manager@oyacredit.ng", pass: "manager123" },
              ].map((c) => (
                <button
                  key={c.role}
                  type="button"
                  onClick={() => { setEmail(c.email); setPassword(c.pass); }}
                  className="w-full text-left px-3 py-1.5 rounded text-xs hover:bg-gray-100 transition flex justify-between"
                >
                  <span className="font-medium text-oya-dark">{c.role}</span>
                  <span className="text-oya-muted">{c.email}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-oya-muted mt-8">
            © 2026 OyaMicroCredit Nigeria · Licensed by Lagos State
          </p>
        </div>
      </div>
    </div>
  );
}