import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { User, Building2, Mail, ShieldCheck, ArrowRight, UserCog, Users, Lock } from "lucide-react";
import { supabase } from "../lib/Supabase/supabase.js";

export default function SignupPage() {
  const [role, setRole] = useState("technician");
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
  });

  const navigate = useNavigate();

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
  // Validation
  if (!agreed) {
    alert("Please accept the Terms and Conditions.");
    return;
  }

  if (form.password !== form.confirm) {
    alert("Passwords do not match.");
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email: form.email,
    password: form.password,
    options: {
      data: {
        full_name: form.fullName,
        role: role,
      },
    },
  });

  if (error) {
    alert(error.message);
    console.log(error);
    return;
  }

  console.log(data);
  alert("Account created successfully! Please check your email.");
  navigate("/login");
};

  return (
    <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left panel */}
        <div className="relative bg-gradient-to-br from-blue-700 via-blue-700 to-blue-900 text-white p-10 flex flex-col justify-between overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 right-6 w-40 h-40 border-2 border-white rounded-2xl rotate-6" />
            <div className="absolute top-40 right-16 w-32 h-32 border-2 border-white rounded-2xl -rotate-6" />
            <div className="absolute top-72 right-4 w-28 h-28 border-2 border-white rounded-2xl rotate-12" />
          </div>

          <div className="relative z-10">
            <h1 className="text-xl font-bold tracking-tight">MaintainIQ</h1>
          </div>

          <div className="relative z-10 space-y-4 mt-24">
            <h2 className="text-3xl font-bold leading-tight">
              Empower your field operations.
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
              Join the industry leader in digital asset management. Scan,
              Report, Diagnose, Maintain. All from the palm of your hand.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 mt-10">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-[11px] uppercase tracking-wide text-blue-100">
                Uptime Reliable
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">2M+</div>
              <div className="text-[11px] uppercase tracking-wide text-blue-100">
                Assets Logged
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
          <p className="text-sm text-slate-500 mt-1">
            Start managing your facility with precision.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                <User className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={update("fullName")}
                  className="w-full text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email
              </label>
              <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                <Mail className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="email"
                  placeholder="john@company.com"
                  value={form.email}
                  onChange={update("email")}
                  className="w-full text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Select Your Role
              </label>
              <div className="mt-1 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("technician")}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border py-3 text-sm font-medium transition-colors ${
                    role === "technician"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <UserCog className="w-4 h-4" />
                  Technician
                </button>
                <button
                  type="button"
                  onClick={() => setRole("user")}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border py-3 text-sm font-medium transition-colors ${
                    role === "user"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  User
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Password
                </label>
                <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                  <Lock className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={update("password")}
                    className="w-full text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Confirm
                </label>
                <div className="mt-1 flex items-center border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600">
                  <Lock className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={form.confirm}
                    onChange={update("confirm")}
                    className="w-full text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              I agree to the{" "}
              <a href="#" className="text-blue-600 font-medium hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 font-medium hover:underline">
                Privacy Policy
              </a>
              .
            </label>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-center text-xs text-slate-500">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Encrypted Connection
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-slate-600">
                Help
              </a>
              <span>English (US)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
