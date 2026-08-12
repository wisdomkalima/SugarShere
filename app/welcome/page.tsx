import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-lg text-center">

        <CheckCircle2
          size={64}
          className="mx-auto text-amber-400"
        />

        <h1 className="mt-8 text-4xl font-bold text-white">
          Welcome to SugarSphere
        </h1>

        <p className="mt-4 leading-7 text-slate-400">
          Your account has been created successfully.
          Let's build your profile so you can start
          discovering meaningful connections.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex rounded-full bg-amber-400 px-8 py-4 font-semibold text-slate-950 hover:bg-amber-300"
        >
          Continue to Sign In
        </Link>

      </div>
    </main>
  );
}