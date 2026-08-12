"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Lock,
  Mail,
  User,
} from "lucide-react";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();

    const dateOfBirth = String(
      formData.get("dateOfBirth") || ""
    );

    const accountRole = String(
      formData.get("accountRole") || ""
    );

    const password = String(
      formData.get("password") || ""
    );

    const confirmPassword = String(
      formData.get("confirmPassword") || ""
    );

    const termsAccepted = formData.get("terms");

    // Basic validation
    if (!name || !email || !dateOfBirth || !accountRole) {
      setError("Please complete all required fields.");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (!termsAccepted) {
      setError(
        "You must accept the terms and privacy policy."
      );
      setLoading(false);
      return;
    }

    // Check age
    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age =
      today.getFullYear() -
      birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    if (age < 18) {
      setError(
        "You must be at least 18 years old to join SugarSphere."
      );
      setLoading(false);
      return;
    }

    try {
  const response = await fetch(
    "/api/auth/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        dateOfBirth,
        accountRole,
        password,
      }),
    }
  );

  const data = await response.json().catch(() => ({
  error: "The server returned an invalid response.",
}));

  if (!response.ok) {
    setError(
      data.error ||
        "Unable to create your account."
    );

    setLoading(false);
    return;
  }

  // Account successfully created
  window.location.href = "/login?registered=true";
} catch (error) {
  console.error(error);

  setError(
    "Unable to connect to the server. Please try again."
  );
} finally {
  setLoading(false);
}
  }

  return (
    <form
      method="post"
      className="space-y-5"
      onSubmit={handleSubmit}
    >
      {/* Error message */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-400">
          {error}
        </div>
      )}

      {/* Full name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Full Name
        </label>

        <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-400/30">
          <User
            size={18}
            className="mr-3 shrink-0 text-slate-500"
          />

          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="register-email"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Email Address
        </label>

        <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-400/30">
          <Mail
            size={18}
            className="mr-3 shrink-0 text-slate-500"
          />

          <input
            id="register-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Date of birth */}
      <div>
        <label
          htmlFor="dateOfBirth"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Date of Birth
        </label>

        <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-400/30">
          <Calendar
            size={18}
            className="mr-3 shrink-0 text-slate-500"
          />

          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            required
            className="w-full bg-transparent py-4 text-white outline-none"
          />
        </div>

        <p className="mt-2 text-xs text-slate-500">
          You must be 18 or older to create an account.
        </p>
      </div>

      {/* Account type */}
      <div>
        <label
          htmlFor="accountRole"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          I am joining as
        </label>

        <select
          id="accountRole"
          name="accountRole"
          required
          defaultValue=""
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-amber-400"
        >
          <option value="" disabled>
            Select your account type
          </option>

          <option value="SUGAR_DADDY">
            Sugar Daddy
          </option>

          <option value="SUGAR_MOMMY">
            Sugar Mommy
          </option>

          <option value="SUGAR_BABY">
            Sugar Baby
          </option>

          <option value="OPEN_TO_MATCH">
            Open to Match
          </option>
        </select>
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="register-password"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Password
        </label>

        <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-400/30">
          <Lock
            size={18}
            className="mr-3 shrink-0 text-slate-500"
          />

          <input
            id="register-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimum 8 characters"
            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-600"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword((value) => !value)
            }
            className="ml-2 text-xs font-medium text-slate-400 hover:text-amber-400"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Confirm password */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Confirm Password
        </label>

        <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-400/30">
          <Lock
            size={18}
            className="mr-3 shrink-0 text-slate-500"
          />

          <input
            id="confirmPassword"
            name="confirmPassword"
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Repeat your password"
            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-600"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                (value) => !value
              )
            }
            className="ml-2 text-xs font-medium text-slate-400 hover:text-amber-400"
          >
            {showConfirmPassword
              ? "Hide"
              : "Show"}
          </button>
        </div>
      </div>

      {/* Terms */}
      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-400">
        <input
          type="checkbox"
          name="terms"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-600 bg-slate-900 accent-amber-400"
        />

        <span>
          I confirm that I am 18 or older and agree
          to SugarSphere's terms of service and
          privacy policy.
        </span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-4 font-semibold text-slate-950 transition hover:bg-amber-300 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          "Creating Account..."
        ) : (
          <>
            Create Account
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}