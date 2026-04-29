import { useState } from "react";
import useAuth from "../hooks/useAuth";

export default function Register() {
  const { register } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ validation email
  const isValidEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

 const handleRegister = async () => {
  if (!isValidEmail(email)) {
    alert("Please enter a valid email");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
    const res = await register(email, password);
    console.log("REGISTER SUCCESS:", res);

    // 🔐 si backend renvoie token
    localStorage.setItem("token", res.access_token);

    alert("User created !");

    // 🚀 redirect dashboard
    window.location.href = "/dashboard";

   } catch (err) {
    console.log(err);
    alert("Register failed");
   }
  };

  return (
    <div className="min-h-screen bg-dark-base flex items-center justify-center px-4">

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#76D2DB 1px, transparent 1px), linear-gradient(90deg, #76D2DB 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-sm">

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-9 h-9 rounded-lg bg-cyan flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="3" fill="#0d0d14" />
              <circle cx="9" cy="9" r="6.5" stroke="#0d0d14" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          <span className="font-mono text-sm font-medium tracking-widest text-cream uppercase">
            SafeSite
          </span>
        </div>

        {/* TITLE */}
        <h1 className="text-2xl font-light text-cream mb-1">
          Create account
        </h1>

        <p className="text-sm text-cream/40 font-mono mb-8">
          Security Operations Center
        </p>

        {/* FORM */}
        <div className="space-y-3">

          <div>
            <label className="block text-xs font-mono text-cream/40 uppercase mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@safesite.io"
              className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-sm text-cream"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-cream/40 uppercase mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-sm text-cream"
            />
          </div>

          <button
            onClick={handleRegister}
            className="w-full mt-2 bg-cyan text-dark-base font-mono font-medium text-sm py-3 rounded-lg hover:bg-cyan/90 transition-all"
          >
            Create account →
          </button>

        </div>

      </div>
    </div>
  );
}