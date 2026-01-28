import { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { login as loginService, logout as logoutService } from "../Services/Login";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync("token");
      if (token) setUser({ logged: true });
      setLoading(false);
    };
    loadToken();
  }, []);
  
const login = async (correo, password) => {
  try {
    const data = await loginService(correo, password);

    if (data.token) {
      await SecureStore.setItemAsync("token", data.token);
    }

    setUser(data.user);
    return { success: true };
  } catch (error) {
    console.log("Error en login:", error.response || error);
    return {
      success: false,
      message: error.response?.data?.error || "Credenciales incorrectas",
    };
  }
};


  const logout = async () => {
    await logoutService();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
