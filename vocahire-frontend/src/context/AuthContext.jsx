import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 LOGIN
  const login = (data) => {
    return new Promise((resolve) => {
      const userData = {
        role: data.role,
        email: data.email,
        name: data.name,
        profileImageUrl: data.profileImageUrl,
      };

      setUser(userData);

      const expiryTime = Date.now() + 24 * 60 * 60 * 1000;

      localStorage.setItem("token", data.token);
      localStorage.setItem("expiry", expiryTime);
      localStorage.setItem("user", JSON.stringify(userData));

      resolve();
    });
  };

  // 🔓 LOGOUT
  const logout = () => {
    setUser(null);

    localStorage.removeItem("token");
    localStorage.removeItem("expiry");
    localStorage.removeItem("user");

    // 🔥 redirect + refresh
    window.location.href = "/login";
  };

  // 🔄 Restore session on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    const expiry = localStorage.getItem("expiry");
    const savedUser = localStorage.getItem("user");

    if (token && expiry && savedUser) {
      if (Date.now() > expiry) {
        logout();
      } else {
        try {
          setUser(JSON.parse(savedUser)); // 🔥 dynamic user restore
        } catch (err) {
          logout();
        }
      }
    }

    setLoading(false);
  }, []);

  // ⏰ Auto logout (without refresh)
  useEffect(() => {
    const expiry = localStorage.getItem("expiry");

    if (!expiry) return;

    const remainingTime = expiry - Date.now();

    if (remainingTime <= 0) {
      logout();
      return;
    }

    const timer = setTimeout(() => {
      logout();
    }, remainingTime);

    return () => clearTimeout(timer);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🔥 Hook
export const useAuth = () => useContext(AuthContext);