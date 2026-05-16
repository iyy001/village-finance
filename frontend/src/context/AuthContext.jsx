import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("vf_user") || "null")
  );

  const login = async (phone, password) => {
    const { data } = await loginUser({ phone, password });
    localStorage.setItem("vf_user", JSON.stringify(data));
    localStorage.setItem("token", data.token);
    setUser(data);
  };

  const register = async (name, phone, password) => {
    const { data } = await registerUser({ name, phone, password });
    localStorage.setItem("vf_user", JSON.stringify(data));
    localStorage.setItem("token", data.token);
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("vf_user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
