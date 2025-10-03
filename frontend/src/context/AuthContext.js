import { createContext, useState, useEffect } from "react";

// Create AuthContext
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    token: localStorage.getItem("token") || null,
    role: localStorage.getItem("role") || null,
    name: localStorage.getItem("name") || null,
  });

  // Save user info in localStorage whenever it changes
  useEffect(() => {
    if (user.token) {
      localStorage.setItem("token", user.token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("name", user.name);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");
    }
  }, [user]);

  // Login function to update context
  const login = ({ token, role, name }) => {
    setUser({ token, role, name });
  };

  // Logout function
  const logout = () => {
    setUser({ token: null, role: null, name: null });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
