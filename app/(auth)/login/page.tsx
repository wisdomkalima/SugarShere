import Link from "next/link";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Side */}
        <section className="relative hidden overflow-hidden border-r border-slate-800 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-950 to-slate-900" />

          <div className="relative z-10 max-w-lg p-10">
            <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              Premium Relationship Platform
            </span>

            <h1 className="mt-8 text-6xl font-bold text-white">
              SugarSphere
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Meet verified adults looking for respectful, transparent,
              and meaningful relationships.
            </p>

            <div className="mt-12 space-y-5">
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-amber-400" size={22} />
                <span className="text-slate-300">
                  Verified Members
                </span>
              </div>

              <div className="flex items-center gap-4">
                <ShieldCheck className="text-amber-400" size={22} />
                <span className="text-slate-300">
                  Secure Private Messaging
                </span>
              </div>

              <div className="flex items-center gap-4">
                <ShieldCheck className="text-amber-400" size={22} />
                <span className="text-slate-300">
                  AI Scam Protection
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side */}
        <section className="flex items-center justify-center px-6 py-16 sm:px-8">
          <div className="w-full max-w-md">

            <Link
              href="/"
              className="text-3xl font-bold text-white"
            >
              SugarSphere
            </Link>

            <h2 className="mt-10 text-4xl font-bold text-white">
              Welcome Back
            </h2>

            <p className="mt-3 text-slate-400">
              Sign in to continue your premium dating experience.
            </p>

            <form className="mt-10 space-y-6">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400">
                  <Mail
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-sm text-amber-400 transition hover:text-amber-300"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400">
                  <Lock
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-amber-400"
                />

                Remember me
              </label>

              {/* Sign In */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-4 font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Sign In
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center">
              <div className="h-px flex-1 bg-slate-800" />

              <span className="mx-4 text-sm text-slate-500">
                OR
              </span>

              <div className="h-px flex-1 bg-slate-800" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="flex w-full items-center justify-center rounded-xl border border-slate-700 py-4 font-medium text-white transition hover:bg-slate-900"
            >
              Continue with Google
            </button>

            {/* Apple */}
            <button
              type="button"
              className="mt-4 flex w-full items-center justify-center rounded-xl border border-slate-700 py-4 font-medium text-white transition hover:bg-slate-900"
            >
              Continue with Apple
            </button>

            {/* Register */}
            <p className="mt-10 text-center text-slate-400">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-amber-400 transition hover:text-amber-300"
              >
                Create Account
              </Link>
            </p>

            {/* Security */}
            <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm leading-6 text-slate-400">
                🔒 Your privacy matters. SugarSphere uses secure
                authentication and privacy-focused technology to help
                protect your account.
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}