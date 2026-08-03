import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Welcome to SugarSphere</h1>

      <Link
        href="/login"
        className="rounded-lg bg-amber-400 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-300"
      >
        Sign In
      </Link>
    </main>
  );
}