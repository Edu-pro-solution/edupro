
import axios from "axios";
// Vite exposes only variables that start with VITE_
const API_BASE = process.env.REACT_APP_API_URL;

const useAuth = () => {
  /* =========================
     REGISTER
  ========================= */
  const register = async (fullname, phone, username, email, password) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/signup`, {
        fullname,
        phone,
        username,
        email,
        password,
      });

      // Save auth info
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Registration failed" };
    }
  };

  /* =========================
     LOGIN
  ========================= */
const login = async (email, password) => {
  const res = await axios.post(`${API_BASE}/auth/login`, {
    email,
    password,
  });

  if (!res.data?.token) {
    throw new Error("Invalid login response");
  }

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("refreshToken", res.data.refreshToken);
  localStorage.setItem("user", JSON.stringify(res.data.user));

  return res.data.user;
};


  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {
    localStorage.clear();
  };

  return { register, login, logout };
};

export default useAuth;
