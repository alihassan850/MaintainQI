import { useState } from "react";
import { supabase } from "../lib/Supabase/supabase.js";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  QrCode,
  Settings,
  Wrench,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSignIn = async () => {
  if (!form.email || !form.password) {
    alert("Please enter email and password.");
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: form.email,
    password: form.password,
  });

  if (error) {
    alert(error.message);
    console.error(error);
    return;
  }

  console.log("User:", data.user);
  console.log("Metadata:", data.user.user_metadata);

  // Redirect after successful login
  navigate("/user-dashboard");
};

  return (
    <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left panel - illustration */}
        <div className="relative bg-gradient-to-br from-blue-700 via-blue-700 to-blue-900 p-8 flex flex-col">
          <div className="relative flex-1 rounded-xl bg-blue-900/40 overflow-hidden min-h-[280px]">
            {/* Decorative floating cards */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-6 right-8 w-24 h-24 border-2 border-white rounded-xl rotate-6" />
              <div className="absolute bottom-10 left-6 w-20 h-20 border-2 border-white rounded-xl -rotate-6" />
            </div>

            <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <QrCode className="w-10 h-10 text-white" />
            </div>
            <div className="absolute top-14 right-10 bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <div className="absolute bottom-24 right-16 bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div className="absolute bottom-10 left-16 bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <Wrench className="w-9 h-9 text-white" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-white text-2xl font-bold">
              Intelligent Asset Management
            </h2>
            <p className="text-blue-100 text-sm mt-1">
              Scan. Report. Diagnose. Maintain.
            </p>
          </div>
        </div>

        {/* Right panel - form */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="text-sm text-slate-500 mt-1">
            Log in to your account to continue
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email
              </label>
              <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                <Mail className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={update("email")}
                  className="w-full text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                <Lock className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={update("password")}
                  className="w-full text-sm outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={keepLoggedIn}
                onChange={(e) => setKeepLoggedIn(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              Keep me logged in
            </label>

            <button
              type="button"
              onClick={handleSignIn}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors"
            >
              Login
            </button>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="flex-1 h-px bg-slate-200" />
              or continue with
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <GoogleIcon className="w-4 h-4" />
              Google Workspace
            </button>

            <p className="text-center text-xs text-slate-500">
              Don't have an account?{" "}
              <a href="#" className="text-blue-600 font-semibold hover:underline">
                Start 14-day free trial
              </a>
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
            <a href="#" className="hover:text-slate-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-600">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-600">
              Help Center
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.27A11.99 11.99 0 0 0 0 12c0 1.93.46 3.76 1.27 5.39l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.61l4 3.11C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}
