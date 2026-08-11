import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Heart,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* ================= NAVBAR ================= */}

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

          <Link
            href="/"
            className="text-2xl font-bold tracking-tight"
          >
            Sugar<span className="text-amber-400">Sphere</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#how-it-works"
              className="text-sm text-white/70 transition hover:text-white"
            >
              How It Works
            </a>

            <a
              href="#safety"
              className="text-sm text-white/70 transition hover:text-white"
            >
              Safety
            </a>

            <a
              href="#membership"
              className="text-sm text-white/70 transition hover:text-white"
            >
              Membership
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 sm:block"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-300"
            >
              Join SugarSphere
            </Link>
          </div>

        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="relative flex min-h-screen items-center overflow-hidden pt-24">

        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(245,158,11,0.16),transparent_35%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.12),transparent_30%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#080808]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8">

          {/* Hero Copy */}

          <div>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-300">
              <Sparkles size={16} />
              Where luxury meets connection
            </div>

            <h1 className="max-w-4xl text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              Find someone
              <span className="block text-amber-400">
                worth your time.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/60 sm:text-xl">
              SugarSphere brings ambitious, successful and open-minded adults
              together for genuine connections built around chemistry,
              generosity, respect and mutual understanding.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/register"
                className="group flex items-center justify-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-bold text-black transition hover:bg-amber-300"
              >
                Create Your Account

                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#how-it-works"
                className="flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-medium text-white transition hover:bg-white/10"
              >
                Discover SugarSphere
              </Link>

            </div>

            {/* Trust */}

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/50">

              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={17}
                  className="text-amber-400"
                />
                Privacy focused
              </div>

              <div className="flex items-center gap-2">
                <Lock
                  size={17}
                  className="text-amber-400"
                />
                Secure
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={17}
                  className="text-amber-400"
                />
                Verification
              </div>

            </div>

          </div>

          {/* Hero Visual */}

          <div className="relative hidden lg:block">

            <div className="absolute -inset-10 rounded-full bg-amber-400/10 blur-3xl" />

            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-amber-500/20 via-black to-purple-900/20 shadow-2xl">

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-8">

                <div className="mb-4 flex items-center gap-2">
                  <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-black">
                    VERIFIED
                  </span>

                  <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white/80">
                    Premium Member
                  </span>
                </div>

                <h2 className="text-3xl font-bold">
                  Meaningful connections.
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/60">
                  Meet people who value ambition, chemistry, generosity and
                  authentic relationships.
                </p>

              </div>

              <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 backdrop-blur">
                <Heart
                  className="fill-amber-400 text-amber-400"
                  size={22}
                />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= INTRO ================= */}

      <section className="border-y border-white/10 bg-[#0c0c0c] py-24">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <Crown
            className="mx-auto text-amber-400"
            size={32}
          />

          <h2 className="mt-6 text-4xl font-bold sm:text-5xl">
            Dating, with a little more intention.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/50">
            SugarSphere is designed for adults who want clarity about what
            they are looking for and the freedom to build relationships on
            their own terms.
          </p>

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section
        id="how-it-works"
        className="py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="max-w-2xl">

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
              Simple by design
            </span>

            <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
              Your next connection is only a few steps away.
            </h2>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Create your profile",
                text: "Tell the community who you are, what you value and the kind of connection you're looking for.",
              },
              {
                number: "02",
                title: "Discover people",
                text: "Browse profiles and discover adults who match your preferences, lifestyle and expectations.",
              },
              {
                number: "03",
                title: "Start connecting",
                text: "When the chemistry feels right, connect privately and start a conversation.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-amber-400/30 hover:bg-white/[0.05]"
              >
                <span className="text-sm font-bold text-amber-400">
                  {item.number}
                </span>

                <h3 className="mt-8 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-white/50">
                  {item.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= LUXURY SECTION ================= */}

      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-amber-500/10 via-[#080808] to-purple-900/10 py-28">

        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">

          <div>

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
              The SugarSphere experience
            </span>

            <h2 className="mt-6 text-5xl font-black leading-tight">
              Romance deserves
              <span className="block text-amber-400">
                better standards.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/50">
              Whether you're looking for companionship, romance, mentorship,
              lifestyle compatibility or something uniquely yours, start
              with honesty and mutual respect.
            </p>

            <Link
              href="/register"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-black transition hover:bg-white/90"
            >
              Join the Community
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
              <Heart className="text-amber-400" />
              <h3 className="mt-6 text-xl font-bold">
                Real chemistry
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Focus on compatibility and connection rather than endless
                swiping.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
              <Crown className="text-amber-400" />
              <h3 className="mt-6 text-xl font-bold">
                Premium community
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                A space designed around mature expectations and intentional
                relationships.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
              <Sparkles className="text-amber-400" />
              <h3 className="mt-6 text-xl font-bold">
                Personal expression
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Build a profile that reflects your personality and lifestyle.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
              <Star className="text-amber-400" />
              <h3 className="mt-6 text-xl font-bold">
                Quality over quantity
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Discover fewer, more relevant connections.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= SAFETY ================= */}

      <section
        id="safety"
        className="py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            <div>

              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
                Safety first
              </span>

              <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                Luxury means feeling secure, too.
              </h2>

              <p className="mt-6 text-lg leading-8 text-white/50">
                We're building SugarSphere with privacy, authenticity and
                responsible dating at the center of the experience.
              </p>

            </div>

            <div className="space-y-4">

              {[
                "Age-gated membership",
                "Profile and identity verification",
                "Private messaging controls",
                "Block and report tools",
                "Fraud and scam prevention",
                "Privacy-focused profile settings",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <CheckCircle2
                    className="shrink-0 text-amber-400"
                    size={20}
                  />

                  <span className="text-white/80">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ================= MEMBERSHIP ================= */}

      <section
        id="membership"
        className="px-6 py-28"
      >

        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-white/[0.03] to-purple-500/10 p-10 text-center sm:p-16">

          <Crown
            className="mx-auto text-amber-400"
            size={38}
          />

          <h2 className="mt-7 text-4xl font-black sm:text-6xl">
            Your story starts here.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/50">
            Join SugarSphere and discover a more intentional way to connect,
            date and build relationships.
          </p>

          <Link
            href="/register"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-amber-400 px-9 py-4 font-bold text-black transition hover:bg-amber-300"
          >
            Join SugarSphere
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10 bg-black">

        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-8">

          <div>

            <Link
              href="/"
              className="text-2xl font-bold"
            >
              Sugar<span className="text-amber-400">Sphere</span>
            </Link>

            <p className="mt-2 text-sm text-white/40">
              Luxury connections. Genuine chemistry.
            </p>

          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/40">

            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-white"
            >
              Terms
            </Link>

            <Link
              href="/safety"
              className="transition hover:text-white"
            >
              Safety
            </Link>

            <Link
              href="/login"
              className="transition hover:text-white"
            >
              Sign In
            </Link>

          </div>

        </div>

        <div className="border-t border-white/5 py-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} SugarSphere. All rights reserved.
        </div>

      </footer>

    </main>
  );
}
