import { useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import { useAuth } from "../../context/AuthContext";

const tabs = ["Profile", "System", "Roles & Permissions", "Branches", "About"];

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AppLayout>
      <div className="space-y-5 max-w-4xl">

        <div>
          <h1 className="text-xl font-bold text-oya-dark">Settings</h1>
          <p className="text-sm text-oya-muted mt-0.5">Manage your account and system preferences</p>
        </div>

        {saved && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Settings saved successfully.
          </div>
        )}

        <div className="flex gap-6">
          {/* Sidebar Tabs */}
          <div className="w-44 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 p-2 space-y-0.5">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition
                    ${activeTab === tab ? "bg-oya-green text-white font-medium" : "text-oya-muted hover:bg-gray-50 hover:text-oya-dark"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-white rounded-xl border border-gray-100 p-6">

            {/* Profile Tab */}
            {activeTab === "Profile" && (
              <div className="space-y-5">
                <h2 className="text-base font-semibold text-oya-dark">Profile Settings</h2>
                <div className="flex items-center gap-4 pb-5 border-b border-gray-100">
                  <div className="w-16 h-16 bg-oya-green rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user?.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-oya-dark">{user?.name}</p>
                    <p className="text-xs text-oya-muted capitalize">{user?.role?.replace("_", " ")} · {user?.branch}</p>
                    <button className="text-xs text-oya-green hover:underline mt-1">Change photo</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Full Name", value: user?.name, type: "text" },
                    { label: "Email Address", value: user?.email, type: "email" },
                    { label: "Branch", value: user?.branch, type: "text" },
                    { label: "Role", value: user?.role?.replace("_", " "), type: "text", disabled: true },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-xs font-medium text-oya-dark block mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        disabled={field.disabled}
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green disabled:bg-gray-50 disabled:text-oya-muted"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-xs font-medium text-oya-dark block mb-1.5">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-oya-dark block mb-1.5">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-oya-dark block mb-1.5">Confirm Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green" />
                  </div>
                </div>
                <button onClick={handleSave} className="bg-oya-green hover:bg-green-800 text-white text-sm font-medium px-5 py-2 rounded-lg transition">
                  Save Changes
                </button>
              </div>
            )}

            {/* System Tab */}
            {activeTab === "System" && (
              <div className="space-y-5">
                <h2 className="text-base font-semibold text-oya-dark">System Preferences</h2>
                {[
                  { label: "Default Interest Rate (%)", value: "4", hint: "Applied to new micro loans" },
                  { label: "Max Loan Amount (₦)", value: "5000000", hint: "Maximum SME loan ceiling" },
                  { label: "Overdue Grace Period (days)", value: "7", hint: "Days before loan is marked overdue" },
                  { label: "NPL Threshold (%)", value: "5", hint: "Alert when NPL exceeds this value" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="text-xs font-medium text-oya-dark block mb-1">{field.label}</label>
                    <input defaultValue={field.value} type="number" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-oya-green" />
                    <p className="text-xs text-oya-muted mt-1">{field.hint}</p>
                  </div>
                ))}
                <div className="space-y-3">
                  {[
                    { label: "Email notifications for overdue loans", defaultChecked: true },
                    { label: "Daily repayment summary report", defaultChecked: true },
                    { label: "Require manager approval for loans above ₦500,000", defaultChecked: true },
                    { label: "Two-factor authentication", defaultChecked: false },
                  ].map((toggle) => (
                    <div key={toggle.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-oya-dark">{toggle.label}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={toggle.defaultChecked} className="sr-only peer" />
                        <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-oya-green peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                      </label>
                    </div>
                  ))}
                </div>
                <button onClick={handleSave} className="bg-oya-green hover:bg-green-800 text-white text-sm font-medium px-5 py-2 rounded-lg transition">
                  Save Preferences
                </button>
              </div>
            )}

            {/* Roles Tab */}
            {activeTab === "Roles & Permissions" && (
              <div className="space-y-5">
                <h2 className="text-base font-semibold text-oya-dark">Roles & Permissions</h2>
                {[
                  {
                    role: "Admin",
                    desc: "Full system access including settings, reports and user management",
                    permissions: ["View all loans", "Approve/Reject loans", "Disburse loans", "View reports", "Manage settings", "Manage users"],
                    color: "bg-purple-100 text-purple-700",
                  },
                  {
                    role: "Manager",
                    desc: "Can approve/reject loans, view all branch data and reports",
                    permissions: ["View all loans", "Approve/Reject loans", "Disburse loans", "View reports"],
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    role: "Loan Officer",
                    desc: "Can create applications, submit for review and track repayments",
                    permissions: ["Create applications", "View own loans", "Log repayments", "Log contacts"],
                    color: "bg-green-100 text-green-700",
                  },
                ].map((r) => (
                  <div key={r.role} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${r.color}`}>{r.role}</span>
                    </div>
                    <p className="text-xs text-oya-muted mb-3">{r.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {r.permissions.map((p) => (
                        <span key={p} className="text-xs bg-gray-100 text-oya-dark px-2.5 py-1 rounded-lg">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Branches Tab */}
            {activeTab === "Branches" && (
              <div className="space-y-4">
                <h2 className="text-base font-semibold text-oya-dark">Branch Configuration</h2>
                {["Lagos Island", "Ikeja", "Surulere", "Yaba", "Badagry"].map((branch, i) => (
                  <div key={branch} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-oya-dark">{branch}</p>
                        <p className="text-xs text-oya-muted">Branch Code: BR-00{i + 1} · Lagos State</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">Active</span>
                      <button className="text-xs text-oya-muted hover:text-oya-dark border border-gray-200 px-3 py-1 rounded-lg transition">Edit</button>
                    </div>
                  </div>
                ))}
                <button className="flex items-center gap-2 text-sm text-oya-green border border-oya-green px-4 py-2 rounded-lg hover:bg-green-50 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Branch
                </button>
              </div>
            )}

            {/* About Tab */}
            {activeTab === "About" && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-oya-green rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">O</span>
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-oya-dark">OyaMicroCredit LOS</h2>
                    <p className="text-xs text-oya-muted">Loan Origination & Management System</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "Version", value: "1.0.0" },
                    { label: "Build", value: "2026.05.25" },
                    { label: "License", value: "Licensed by Lagos State — Money Lenders Act" },
                    { label: "Organization", value: "OyaMicroCredit Nigeria Ltd" },
                    { label: "Contact", value: "info.nigeria@oyamicrocredit.com" },
                    { label: "Support Line", value: "020-1343-8000" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between py-2 border-b border-gray-50 last:border-0 text-sm">
                      <span className="text-oya-muted">{row.label}</span>
                      <span className="font-medium text-oya-dark">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-xs text-oya-muted">
                  Built with React, Vite, Tailwind CSS and Recharts. Developed as an enterprise portfolio project for OyaMicroCredit Nigeria.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}