import Link from "next/link";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";

import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left side */}
        <section className="relative hidden overflow-hidden border-r border-slate-800 lg:flex lg:items-center lg:justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-slate-950 to-slate-900" />

          <div className="relative z-10 max-w-lg p-10">

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              <Sparkles size={16} />
              Join SugarSphere
            </span>

            <h1 className="mt-8 text-6xl font-bold leading-tight tracking-tight text-white">
              Find Premium
              <span className="block text-amber-400">
                Connections
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Join a community of adults looking for respectful,
              transparent, and meaningful relationships.
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                  <Heart
                    className="text-amber-400"
                    size={20}
                  />
                </div>

                <span className="text-slate-300">
                  Verified members
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                  <ShieldCheck
                    className="text-amber-400"
                    size={20}
                  />
                </div>

                <span className="text-slate-300">
                  Secure private messaging
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                  <ShieldCheck
                    className="text-amber-400"
                    size={20}
                  />
                </div>

                <span className="text-slate-300">
                  Privacy-focused dating
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                  <ShieldCheck
                    className="text-amber-400"
                    size={20}
                  />
                </div>

                <span className="text-slate-300">
                  Built for meaningful connections
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* Right side */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-8 lg:py-16">
          <div className="w-full max-w-lg">

            {/* Logo */}
            <Link
              href="/"
              className="inline-block text-3xl font-bold tracking-tight text-white transition hover:text-amber-400"
            >
              Sugar<span className="text-amber-400">Sphere</span>
            </Link>

            {/* Heading */}
            <div className="mt-8">
              <h2 className="text-4xl font-bold tracking-tight text-white">
                Create Your Account
              </h2>

              <p className="mt-3 text-slate-400">
                Join SugarSphere and start meeting new people.
              </p>
            </div>

            {/* Social authentication */}
            <SocialAuthButtons />

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-800" />

              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Or continue with email
              </span>

              <div className="h-px flex-1 bg-slate-800" />
            </div>

            {/* Registration form */}
            <RegisterForm />

            {/* Login */}
            <p className="mt-8 text-center text-slate-400">
              Already have an account?{" "}

              <Link
                href="/login"
                className="font-semibold text-amber-400 transition hover:text-amber-300"
              >
                Sign In
              </Link>
            </p>

            {/* Privacy notice */}
            <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-400"
                />

                <p className="text-sm leading-6 text-slate-400">
                  Your information is kept private and protected.
                  SugarSphere is an adults-only platform. You must
                  be 18 or older to create an account.
                </p>
              </div>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}