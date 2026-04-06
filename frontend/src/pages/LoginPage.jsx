import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(formData);
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid lg:grid-cols-[0.95fr_1.05fr]">
        <div className="bg-slate-900 px-8 py-10 text-white sm:px-10">
          <p className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-brand-200">Welcome back</p>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight">
            Sign in to manage listings and connect with book buyers.
          </h1>
          <p className="mt-4 text-slate-300">
            Keep your marketplace profile active, update prices, and stay on top of incoming interest.
          </p>
        </div>

        <div className="px-8 py-10 sm:px-10">
          <h2 className="font-heading text-3xl font-bold text-slate-900">Log in</h2>
          <p className="mt-2 text-sm text-slate-500">Use your BookBridge account to continue.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Email</span>
              <input
                type="email"
                value={formData.email}
                onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                className="input-field"
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Password</span>
              <input
                type="password"
                value={formData.password}
                onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
                className="input-field"
                placeholder="Enter your password"
                required
              />
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button type="submit" className="primary-button w-full gap-2" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            New here?{" "}
            <Link to="/register" className="font-semibold text-brand-700 hover:text-brand-800">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
