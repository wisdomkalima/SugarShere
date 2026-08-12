"use client";

import { signIn } from "next-auth/react";

export default function SocialAuthButtons() {
  const handleGoogleSignIn = async () => {
    await signIn("google", {
      callbackUrl: "/onboarding",
    });
  };

  const handleAppleSignIn = async () => {
    await signIn("apple", {
      callbackUrl: "/onboarding",
    });
  };

  return (
    <div className="mt-8 space-y-3">
      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-white px-4 py-4 font-semibold text-slate-900 transition hover:bg-slate-100"
      >
        <span className="font-bold">G</span>
        Continue with Google
      </button>

      <button
        type="button"
        onClick={handleAppleSignIn}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-black px-4 py-4 font-semibold text-white transition hover:bg-slate-900"
      >
        <span className="text-lg"></span>
        Continue with Apple
      </button>
    </div>
  );
}