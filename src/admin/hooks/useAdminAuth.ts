import { useCallback, useState } from "react";

const AUTH_KEY = "aadharshila-demo-admin-auth";

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => window.localStorage.getItem(AUTH_KEY) === "true",
  );

  const login = useCallback(() => {
    window.localStorage.setItem(AUTH_KEY, "true");
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
  }, []);

  return { isAuthenticated, login, logout };
}
