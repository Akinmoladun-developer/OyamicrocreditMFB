import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const MOCK_USERS = [
  {
    id: 1,
    name: "Adaeze Okonkwo",
    email: "admin@oyacredit.ng",
    password: "admin123",
    role: "admin",
    branch: "Head Office",
    avatar: "AO",
  },
  {
    id: 2,
    name: "Emeka Nwosu",
    email: "officer@oyacredit.ng",
    password: "officer123",
    role: "loan_officer",
    branch: "Lagos Island",
    avatar: "EN",
  },
  {
    id: 3,
    name: "Funke Balogun",
    email: "manager@oyacredit.ng",
    password: "manager123",
    role: "manager",
    branch: "Lagos Island",
    avatar: "FB",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = (email, password) => {
    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      setError("");
      return true;
    } else {
      setError("Invalid email or password.");
      return false;
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}