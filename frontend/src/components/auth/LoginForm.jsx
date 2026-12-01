"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!identifier.trim() && !password.trim()) {
      setError("Email or username and password are required.");
      return;
    }
    if (!identifier.trim()) {
      setError("Email or username field is empty.");
      return;
    }
    if (!password.trim()) {
      setError("Password field is empty.");
      return;
    }

    setError("");
    setLoading(true);
    router.push("/dashboard");
  };

  return (
    <div className="w-full lg:w-1/2 min-h-[640px] lg:h-screen flex flex-col justify-center items-center bg-white px-6 sm:px-10 lg:px-16 py-12">
      {/* Taller, slightly narrower balanced form frame */}
      <div className="w-full max-w-[400px] min-h-[520px] flex flex-col justify-center py-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-[34px] sm:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] mb-2">
            Welcome back
          </h2>
          <p className="text-sm text-gray-500">
            Log in to manage your customers.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div
              role="alert"
              className="flex items-center gap-3 text-[13px] font-medium text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] rounded-xl px-4 py-3"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#dc2626] text-[11px] font-extrabold leading-none">
                !
              </span>
              <span>{error}</span>
            </div>
          )}

          {/* Email or username */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="identifier"
              className="text-[13px] font-medium text-gray-700"
            >
              Email or username
            </label>
            <input
              id="identifier"
              type="text"
              placeholder="owner@email.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#4f46e5] focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/15 transition"
            />
          </div>

          {/* Password with show/hide toggle */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-[13px] font-medium text-gray-700"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="•••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 rounded-xl border border-gray-200 bg-white pl-4 pr-11 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#4f46e5] focus:outline-none focus:ring-2 focus:ring-[#4f46e5]/15 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.27-3.11-11-7.5a11.72 11.72 0 013.168-4.477M6.343 6.343A9.973 9.973 0 0112 5c5 0 9.27 3.11 11 7.5a11.827 11.827 0 01-4.172 5.19M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3l18 18"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div className="flex justify-end pt-1">
            <a
              href="#"
              className="text-xs font-medium text-[#4f46e5] hover:text-[#4338ca] hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full h-12 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-60 text-white text-sm font-semibold shadow-[0_6px_16px_rgba(79,70,229,0.28)] transition cursor-pointer"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>
      </div>
    </div>
  );
}