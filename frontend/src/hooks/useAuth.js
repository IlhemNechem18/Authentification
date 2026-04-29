import { loginUser, googleLogin, registerUser } from "../api/auth";

export default function useAuth() {

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    localStorage.setItem("token", data.access_token);
    return data; // ❗ ne redirige pas ici
  };

  const loginWithGoogle = async (token) => {
    const data = await googleLogin(token);
    localStorage.setItem("token", data.access_token);
    return data;
  };

  const register = async (email, password) => {
    const data = await registerUser(email, password);
    return data;
  };

  return { login, loginWithGoogle, register };
}