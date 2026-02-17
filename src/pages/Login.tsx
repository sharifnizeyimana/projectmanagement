import { type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";

export default function Login() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? "/dashboard";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const ok = await login(email, password);
    if (!ok) {
      if (!email.trim()) {
        setError("Enter a valid email to continue.");
      } else {
        setError("Sign-in failed. Make sure the API is running.");
      }
      return;
    }
    setError("");
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen grid place-items-center bg-neutral-200 page-shell page-enter">
      <div className="w-full max-w-sm rounded-3xl border border-black/5 bg-white/50 p-6">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-black/50">Demo mode for the dashboard experience.</p>

        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-black/50" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="w-full rounded-2xl border border-black/10 bg-white/70 px-3 py-2 text-sm outline-none"
              placeholder="name@company.com"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-black/50" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="w-full rounded-2xl border border-black/10 bg-white/70 px-3 py-2 text-sm outline-none"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          {error ? <div className="text-xs font-semibold text-red-600">{error}</div> : null}
          <button
            className="w-full rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black disabled:opacity-70"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
