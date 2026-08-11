import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Heart,
  Lock,
  Mail,
  User,
} from "lucide-react";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE */}

        <section className="relative hidden overflow-hidden border-r border-slate-800 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-950 to-slate-900" />

          <div className="relative z-10 max-w-lg p-10">

            <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              Join SugarSphere
            </span>

            <h1 className="mt-8 text-6xl font-bold text-white">
              Find Premium Connections
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Join a community of adults looking for respectful,
              transparent, and meaningful relationships.
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <Heart className="text-amber-400" size={22} />

                <span className="text-slate-300">
                  Verified members
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Heart className="text-amber-400" size={22} />

                <span className="text-slate-300">
                  Secure private messaging
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Heart className="text-amber-400" size={22} />

                <span className="text-slate-300">
                  AI-powered safety features
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* RIGHT SIDE */}

        <section className="flex items-center justify-center px-6 py-16 sm:px-8">

          <div className="w-full max-w-lg">

            <Link
              href="/"
              className="text-3xl font-bold text-white"
            >
              SugarSphere
            </Link>

            <h2 className="mt-8 text-4xl font-bold text-white">
              Create Your Account
            </h2>

            <p className="mt-3 text-slate-400">
              Join SugarSphere and start meeting new people.
            </p>

            <form className="mt-10 space-y-6">

              {/* NAME */}

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:border-amber-400">

                  <User
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />

                </div>
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:border-amber-400">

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

              {/* DATE OF BIRTH */}

              <div>
                <label
                  htmlFor="dateOfBirth"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Date of Birth
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:border-amber-400">

                  <Calendar
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    className="w-full bg-transparent py-4 text-white outline-none"
                  />

                </div>

                <p className="mt-2 text-xs text-slate-500">
                  You must be at least 18 years old to join SugarSphere.
                </p>
              </div>

              {/* ACCOUNT TYPE */}

              <div>

                <label className="mb-3 block text-sm font-medium text-slate-300">
                  I am joining as
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <button
                    type="button"
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-left text-white transition hover:border-amber-400 hover:bg-slate-800"
                  >
                    <span className="block font-semibold">
                      Sugar Daddy
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      Looking for a meaningful connection
                    </span>
                  </button>

                  <button
                    type="button"
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-left text-white transition hover:border-amber-400 hover:bg-slate-800"
                  >
                    <span className="block font-semibold">
                      Sugar Mommy
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      Looking for a meaningful connection
                    </span>
                  </button>

                  <button
                    type="button"
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-left text-white transition hover:border-amber-400 hover:bg-slate-800"
                  >
                    <span className="block font-semibold">
                      Sugar Baby
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      Looking for a meaningful connection
                    </span>
                  </button>

                  <button
                    type="button"
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-left text-white transition hover:border-amber-400 hover:bg-slate-800"
                  >
                    <span className="block font-semibold">
                      Open to Match
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      Let SugarSphere help you discover
                    </span>
                  </button>

                </div>

              </div>

              {/* PASSWORD */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:border-amber-400">

                  <Lock
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />

                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Confirm Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:border-amber-400">

                  <Lock
                    size={18}
                    className="mr-3 shrink-0 text-slate-500"
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />

                </div>
              </div>

              {/* TERMS */}

              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-400">

                <input
                  type="checkbox"
                  name="terms"
                  className="mt-1 h-4 w-4 accent-amber-400"
                />

                <span>
                  I confirm that I am at least 18 years old and agree to
                  SugarSphere's{" "}
                  <Link
                    href="/terms"
                    className="text-amber-400 hover:text-amber-300"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-amber-400 hover:text-amber-300"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>

              </label>

              {/* SUBMIT */}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-4 font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Create Account

                <ArrowRight size={18} />
              </button>

            </form>

            {/* LOGIN */}

            <p className="mt-8 text-center text-slate-400">
              Already have an account?{" "}

              <Link
                href="/login"
                className="font-semibold text-amber-400 hover:text-amber-300"
              >
                Sign In
              </Link>
            </p>

            {/* SECURITY */}

            <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-5">

              <p className="text-sm leading-6 text-slate-400">
                🔒 SugarSphere takes privacy and safety seriously. You can
                verify your identity after creating your account and control
                what information is visible on your profile.
              </p>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}