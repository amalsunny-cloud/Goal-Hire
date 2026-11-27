
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // BUSINESS LOGIC - UNCHANGED
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      toast.success("Login successful!");
      router.replace("/dashboard");

    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Login failed";

      setError(message);
      toast.error(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#f3f5ef] flex items-center justify-center p-0 sm:p-4">

      <div className="w-full max-w-287.5 min-h-screen sm:min-h-0 lg:h-155 bg-white sm:rounded-2xl overflow-hidden shadow-none sm:shadow-2xl sm:shadow-[#59634b]/10 grid grid-cols-1 lg:grid-cols-2">

        {/* ================================= */}
        {/* LEFT SIDE - BRANDING PANEL */}
        {/* ================================= */}

        <section className="relative h-65 sm:h-70 lg:h-full overflow-hidden bg-linear-to-br from-[#dce8dc] via-[#aebfa5] to-[#657858]">

          {/* Background gradients */}

          <div className="absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-[#344832]/50" />

          {/* Abstract mountain shapes */}

          <div className="absolute inset-0 overflow-hidden">

            <div
              className="absolute w-[110%] h-[55%] bottom-[24%] left-[-5%] bg-linear-to-br from-[#e6edda] via-[#b8c9a9] to-[#829a72] opacity-80"
              style={{
                clipPath:
                  "polygon(0 75%, 20% 48%, 36% 5%, 55% 65%, 72% 35%, 100% 78%, 100% 100%, 0 100%)",
              }}
            />

            <div
              className="absolute w-[120%] h-[42%] bottom-[17%] left-[-10%] bg-linear-to-br from-[#9eb68d] via-[#718b64] to-[#526d49] opacity-90"
              style={{
                clipPath:
                  "polygon(0 45%, 18% 20%, 35% 55%, 54% 18%, 75% 48%, 100% 15%, 100% 100%, 0 100%)",
              }}
            />

            <div
              className="absolute w-[120%] h-[35%] bottom-0 left-[-10%] bg-linear-to-br from-[#526c48] via-[#435d3b] to-[#344a31]"
              style={{
                clipPath:
                  "polygon(0 35%, 25% 10%, 45% 35%, 70% 5%, 100% 30%, 100% 100%, 0 100%)",
              }}
            />

          </div>

          {/* Decorative mist */}

          <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-white/30 blur-3xl" />

          <div className="absolute top-20 -right-20 w-72 h-72 rounded-full bg-[#e4ebd8]/40 blur-3xl" />


          {/* Brand */}

          <div className="relative z-20 flex items-center justify-between px-6 pt-5 lg:px-9 lg:pt-6">

            <Link href="/" className="flex items-center gap-2.5">

              <div className="w-9 h-9 rounded-xl bg-white/50 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-sm">

                <Image
                  src="/icon.png"
                  alt="Goal-Hire logo"
                  width={25}
                  height={25}
                  className="object-contain"
                />

              </div>

              <span className="text-xl font-bold tracking-tight text-[#344632]">
                Goal-Hire
              </span>

            </Link>

            <span className="hidden sm:inline-flex text-xs font-medium text-[#43533d] bg-white/30 border border-white/40 rounded-full px-3 py-1.5 backdrop-blur-md">
              Your career companion
            </span>

          </div>


          {/* Floating feature cards */}

          <div className="relative z-10 hidden lg:block">

            {/* Applications */}

            <div className="absolute top-22.5 left-[12%] flex items-center gap-3 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/70 px-3.5 py-2.5 shadow-xl -rotate-3">

              <div className="w-10 h-10 rounded-full bg-[#e5eddf] flex items-center justify-center text-lg">
                📋
              </div>

              <div>
                <p className="text-[#46563e] text-sm font-semibold">
                  Track applications
                </p>

                <p className="text-[#84917b] text-xs mt-0.5">
                  Stay organized
                </p>
              </div>

            </div>


            {/* Interviews */}

            <div className="absolute top-51.25 right-[8%] flex items-center gap-3 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/70 px-3.5 py-2.5 shadow-xl rotate-2">

              <div className="w-10 h-10 rounded-full bg-[#e4ebd8] flex items-center justify-center text-lg">
                🎯
              </div>

              <div>
                <p className="text-[#46563e] text-sm font-semibold">
                  Prepare for interviews
                </p>

                <p className="text-[#84917b] text-xs mt-0.5">
                  Be ready for opportunities
                </p>
              </div>

            </div>


            {/* Progress */}

            <div className="absolute top-80 left-[17%] flex items-center gap-3 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/70 px-3.5 py-2.5 shadow-xl -rotate-2">

              <div className="w-10 h-10 rounded-full bg-[#e7eddf] flex items-center justify-center text-lg">
                🚀
              </div>

              <div>
                <p className="text-[#46563e] text-sm font-semibold">
                  Manage your progress
                </p>

                <p className="text-[#84917b] text-xs mt-0.5">
                  Every step matters
                </p>
              </div>

            </div>

          </div>


          {/* Bottom text */}

          <div className="absolute z-20 bottom-5 left-6 right-6 lg:bottom-7 lg:left-9 lg:right-9">

            <p className="text-white/70 text-xs sm:text-sm max-w-sm leading-relaxed font-medium">
              Organize your job search, track your progress, and take
              control of your career journey with Goal-Hire.
            </p>

            <div className="hidden lg:flex items-center gap-2 mt-4">

              <div className="w-8 h-1 rounded-full bg-[#40543a]" />

              <div className="w-3 h-1 rounded-full bg-white/60" />

              <div className="w-3 h-1 rounded-full bg-white/60" />

            </div>

          </div>

        </section>


        {/* ================================= */}
        {/* RIGHT SIDE - LOGIN SECTION */}
        {/* ================================= */}

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-10 xl:px-16 lg:py-8 bg-[#fffefa]">

          <div className="w-full max-w-95 mx-auto">

            {/* Heading */}

            <div className="mb-7">

              <p className="text-[11px] font-bold tracking-[0.2em] text-[#71845f] mb-2">
                WELCOME BACK
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-[#303b2d]">
                Login to Goal-Hire
              </h1>

              <p className="text-sm text-[#7c8576] mt-2 leading-relaxed">
                Sign in to continue managing your job applications
                and career progress.
              </p>

            </div>


            {/* Error Alert */}

            {error && (

              <div className="mb-4 flex items-start gap-2.5 p-3 text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-xl">

                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />

                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    d="M12 8v4m0 4h.01"
                  />
                </svg>

                <span>{error}</span>

              </div>

            )}


            {/* Login Form */}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}

              <div className="space-y-2">

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#485442]"
                >
                  Email address
                </label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">

                    <svg
                      className="w-4.5 h-4.5 text-[#9ba591]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="1.7"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>

                  </div>

                  <input
                    type="email"
                    id="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 bg-[#f5f6f1] border border-[#e3e7dc] rounded-lg text-sm text-[#394334] placeholder-[#a5ad9e] outline-none transition-all duration-200 focus:bg-white focus:border-[#82956d] focus:ring-4 focus:ring-[#82956d]/10"
                    required
                  />

                </div>

              </div>


              {/* Password */}

              <div className="space-y-2">

                <div className="flex items-center justify-between gap-2">

                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-[#485442]"
                  >
                    Password
                  </label>

                  <Link
                    href="/auth/forgot-password"
                    className="text-xs font-semibold text-[#61784f] hover:text-[#405b38] transition-colors"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">

                    <svg
                      className="w-4.5 h-4.5 text-[#9ba591]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="1.7"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      <path d="M12 14v3" />
                    </svg>

                  </div>

                  <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 bg-[#f5f6f1] border border-[#e3e7dc] rounded-lg text-sm text-[#394334] placeholder-[#a5ad9e] outline-none transition-all duration-200 focus:bg-white focus:border-[#82956d] focus:ring-4 focus:ring-[#82956d]/10"
                    required
                  />

                </div>

              </div>


              {/* Submit Button */}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 mt-2 px-4 rounded-lg text-sm font-semibold text-white bg-linear-to-r from-[#71865d] to-[#526c47] hover:from-[#63794f] hover:to-[#455d3c] shadow-md shadow-[#63794f]/20 hover:shadow-[#63794f]/30 active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2"
              >

                {loading ? (

                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>

                    Signing in...

                  </>

                ) : (

                  <>
                    Sign In

                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </>

                )}

              </button>

            </form>


            {/* Registration */}

            <div className="mt-7">

              <div className="flex items-center gap-3">

                <div className="flex-1 border-t border-[#e5e8df]" />

                <span className="text-[10px] font-semibold tracking-wider text-[#9ba591] whitespace-nowrap">
                  NEW TO GOAL-HIRE?
                </span>

                <div className="flex-1 border-t border-[#e5e8df]" />

              </div>

              <p className="text-center text-sm text-[#7c8576] mt-5">

                Don't have an account?{" "}

                <Link
                  href="/auth/signup"
                  className="font-semibold text-[#61784f] hover:text-[#405b38] transition-colors"
                >
                  Create an account
                </Link>

              </p>

            </div>


            {/* Security note */}

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#9ba591] text-center">

              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"
                />

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m9 12 2 2 4-4"
                />
              </svg>

              Your career journey, organized securely.

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}
