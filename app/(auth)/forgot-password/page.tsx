import Link from "next/link";
import { ArrowLeft, KeyRound, Mail, ShieldCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE */}
        <section className="relative hidden overflow-hidden border-r border-slate-800 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-950 to-slate-900" />

          <div className="relative z-10 max-w-lg p-10">

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              <ShieldCheck size={18} />
              Secure Account Recovery
            </span>

            <h1 className="mt-8 text-6xl font-bold text-white">
              Don't Worry.
              <br />
              We've Got You.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Forgot your password? Enter the email address associated with
              your SugarSphere account and we'll help you get back in.
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/10">
                  <ShieldCheck
                    size={20}
                    className="text-amber-400"
                  />
                </div>

                <span className="text-slate-300">
                  Secure password recovery
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/10">
                  <KeyRound
                    size={20}
                    className="text-amber-400"
                  />
                </div>

                <span className="text-slate-300">
                  One-time reset links
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/10">
                  <Mail
                    size={20}
                    className="text-amber-400"
                  />
                </div>

                <span className="text-slate-300">
                  Password reset via email
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex items-center justify-center px-6 py-16 sm:px-8">

          <div className="w-full max-w-md">

            {/* LOGO */}

            <Link
              href="/"
              className="text-3xl font-bold text-white"
            >
              SugarSphere
            </Link>

            {/* ICON */}

            <div className="mt-12 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10">
              <KeyRound
                size={30}
                className="text-amber-400"
              />
            </div>

            {/* HEADING */}

            <h2 className="mt-8 text-4xl font-bold text-white">
              Forgot Password?
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              No problem. Enter your email address below and we'll send you
              instructions to create a new password.
            </p>

            {/* FORM */}

            <form className="mt-10 space-y-6">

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
                    required
                    className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                  />

                </div>

              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 py-4 font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Send Reset Link
              </button>

            </form>

            {/* BACK TO LOGIN */}

            <Link
              href="/login"
              className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400 transition hover:text-white"
            >
              <ArrowLeft size={18} />
              Back to Sign In
            </Link>

            {/* HELP BOX */}

            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">

              <h3 className="font-semibold text-white">
                Didn't receive the email?
              </h3>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
                <li>
                  • Check your spam or junk folder.
                </li>

                <li>
                  • Make sure you entered the correct email address.
                </li>

                <li>
                  • Wait a few minutes before requesting another link.
                </li>

                <li>
                  • Contact SugarSphere support if you still need help.
                </li>
              </ul>

            </div>

            {/* PRIVACY */}

            <p className="mt-8 text-center text-xs leading-5 text-slate-500">
              For your security, we won't reveal whether an email address is
              registered with SugarSphere.
            </p>

          </div>

        </section>

      </div>
    </main>
  );
}