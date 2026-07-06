import React, { useState } from "react";
import { Mail, Lock, AlertCircle, ArrowRight } from "lucide-react";
import { ViewState } from "../types";

interface LoginProps {
  onLoginSuccess: (parentEmail: string) => void;
  onNavigate: (view: ViewState) => void;
}

export default function Login({ onLoginSuccess, onNavigate }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please provide your email address and password.");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate realistic parent dashboard authentication
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email);
    }, 600);
  };

  const handleOAuthLogin = (provider: "Google" | "Apple") => {
    setIsLoading(true);
    setError("");
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(
        provider === "Google"
          ? "sarah.johnson@email.com"
          : "sarah.johnson@icloud.com",
      );
    }, 450);
  };

  return (
    <div
      className="min-h-screen bg-slate-100/40 flex items-center justify-center p-4 sm:p-6 md:p-12"
      id="login-container"
    >
      <div
        className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 max-w-5xl w-full overflow-hidden grid md:grid-cols-12"
        id="login-card"
      >
        {/* Left side: Artwork/Branding (5 of 12 cols, keeping proportional to mockup design) */}
        <div
          className="hidden md:flex md:col-span-5 bg-slate-50 relative flex-col justify-between overflow-hidden border-r border-slate-100 p-8"
          id="login-art-panel"
        >
          {/* Logo element at top left */}
          <div
            className="relative z-10 flex flex-col items-center text-center mt-4"
            id="login-logo-container"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-6 bg-blue-500 rounded-full"></span>
              <span className="w-2.5 h-8 bg-rose-500 rounded-full"></span>
              <span className="w-2.5 h-6 bg-yellow-400 rounded-full"></span>
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none mt-1">
              KidSpark
            </h2>
            {/* <span className="text-rose-500 font-extrabold text-xs tracking-wider uppercase">
              Opportunity Project
            </span> */}
            <span className="text-[10px] text-slate-400 font-medium tracking-wide mt-1">
              Discover. Learn. Grow.
            </span>
          </div>

          {/* Embedded Cover Image illustrating library scene */}
          <div
            className="relative my-4 z-10 text-center"
            id="login-image-holder"
          >
            <img
              src="/src/assets/images/kids_walking_to_library_1782080048010.jpg"
              alt="Children walking to public library"
              referrerPolicy="no-referrer"
              className="rounded-2xl shadow-sm border border-slate-100 max-h-72 object-cover mx-auto"
            />
          </div>

          {/* Tagline footer */}
          <div
            className="text-center text-[10px] text-slate-450 font-bold"
            id="login-footer-branding"
          >
            <span>Parent & Primary Kids Portal</span>
          </div>
        </div>

        {/* Right side: Login form (7 of 12 cols) */}
        <div
          className="col-span-12 md:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-white"
          id="login-form-panel"
        >
          {/* Mobile representation of Logo header */}
          <div
            className="flex md:hidden flex-col items-center mb-8"
            id="mobile-login-logo"
          >
            <div className="flex items-center gap-1.5 mb-1 bg-slate-50 p-2 rounded-xl">
              <span className="w-2 h-4 bg-blue-500 rounded-full"></span>
              <span className="w-2 h-5 bg-rose-500 rounded-full"></span>
              <span className="w-2 h-4 bg-yellow-400 rounded-full"></span>
              <span className="text-xs font-bold text-slate-700 ml-1">
                Children Opportunity Project
              </span>
            </div>
          </div>

          <div className="mb-8 text-center" id="login-heading-section">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome Back!
            </h1>
            <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
              Login to continue discovering amazing opportunities for your
              child.
            </p>
          </div>

          {error && (
            <div
              className="bg-rose-50 border border-rose-100 text-rose-700 text-sm p-4 rounded-xl flex items-start gap-2.5 mb-6 animate-fade-in"
              id="login-error"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            id="login-form-element"
          >
            <div id="email-field-container">
              <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-blue-600 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 outline-none transition-all duration-150"
                />
              </div>
            </div>

            <div id="password-field-container">
              <div className="flex justify-between items-center mb-1.5 ml-0.5">
                <label className="block text-xs font-bold text-slate-500">
                  Password
                </label>
                <a
                  href="#forgot"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-blue-600 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 outline-none transition-all duration-150"
                />
              </div>
            </div>

            <div className="flex items-center" id="remember-me-container">
              <input
                id="remember-me-checkbox"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
              />
              <label
                htmlFor="remember-me-checkbox"
                className="ml-2 text-xs text-slate-650 font-semibold cursor-pointer select-none"
              >
                Remember me
              </label>
            </div>

            <button
              id="login-submit-button"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>

          {/* Social Sign In Block matching mockup */}
          <div className="relative my-6" id="login-or-divider">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200"></span>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400">
                or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3" id="oauth-provider-buttons">
            <button
              id="google-login-btn"
              type="button"
              onClick={() => handleOAuthLogin("Google")}
              className="py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.19-5.136 4.19A5.72 5.72 0 0 1 8.24 12.87a5.72 5.72 0 0 1 5.751-5.72c1.488 0 2.846.549 3.899 1.455l3.14-3.14A10.12 10.12 0 0 0 13.99 2 10.14 10.14 0 0 0 3.87 12.13a10.14 10.14 0 0 0 10.12 10.13c5.772 0 9.878-3.9 9.878-9.87 0-.6-.053-1.18-.152-1.742H12.24Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              id="apple-login-btn"
              type="button"
              onClick={() => handleOAuthLogin("Apple")}
              className="py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg
                className="w-4.5 h-4.5 shrink-0 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.92.99-3.03-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.92.1.08.19.1.28.1.86 0 1.95-.58 2.53-1.44Z" />
              </svg>
              <span>Continue with Apple</span>
            </button>
          </div>

          <div className="mt-8 text-center" id="login-signup-link">
            <span className="text-slate-500 text-xs font-semibold">
              Don't have an account?{" "}
            </span>
            <button
              id="goto-register-button"
              type="button"
              onClick={() => onNavigate("register")}
              className="text-blue-600 hover:text-blue-700 font-extrabold hover:underline cursor-pointer text-xs"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
