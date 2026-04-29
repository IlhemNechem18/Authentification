import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

// 🔐 LOGIN
export const loginUser = async (email, password) => {
  try {
    console.log("➡️ Sending login:", email, password);

    const res = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });

    console.log("✅ RESPONSE:", res.data);
    return res.data;

  } catch (err) {
    console.log("❌ AXIOS ERROR:", err.message);
    console.log("❌ STATUS:", err?.response?.status);
    console.log("❌ DATA:", err?.response?.data);

    throw err;
  }
};

// 🔐 GOOGLE LOGIN
export const googleLogin = async (token) => {
  try {
    const res = await axios.post(`${API_URL}/google-login`, {
      token,
    });

    return res.data;
  } catch (err) {
    console.log("Google login error:", err);
    throw err;
  }
};

// 🔐 REGISTER
export const registerUser = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/register`, {
      email,
      password,
    });

    return res.data;
  } catch (err) {
    console.log("Register error:", err);
    throw err;
  }
};