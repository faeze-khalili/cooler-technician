import { useEffect, useState } from 'react';
import { jwtDecode } from "jwt-decode";

const useAuth = () => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
    loading: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      localStorage.removeItem("role");
      setAuth({ isAuthenticated: false, role: null, loading: false });
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const isExpired = decoded.exp * 1000 < Date.now();
      if (isExpired) {
        localStorage.clear();
        setAuth({ isAuthenticated: false, role: null, loading: false });
        return;
      }

      const storedRole = localStorage.getItem("role");
      const role = storedRole || decoded.XafSecurity || null;

      setAuth({
        isAuthenticated: true, // فقط چون توکن معتبره
        role: role, // ممکنه null باشه — این یعنی هنوز role نگرفته
        loading: false
      });

    } catch (err) {
      localStorage.clear();
      setAuth({ isAuthenticated: false, role: null, loading: false });
    }
  }, []);

  return auth;
};

export default useAuth;
