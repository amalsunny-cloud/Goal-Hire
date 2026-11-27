
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // BUSINESS LOGIC - UNCHANGED
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        toast.error("Passwords do not match");
        return;
      }

      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Signup failed");
      }

      toast.success("Account created successfully!");
      router.replace("/auth/login");

    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Signup failed";

      setError(message);
      toast.error(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#f3f5ef] flex items-center justify-center p-0 sm:p-4">

      <div className="w-full max-w-287.5 min-h-screen sm:min-h-0 lg:h-170 bg-white sm:rounded-2xl overflow-hidden shadow-none sm:shadow-2xl sm:shadow-[#59634b]/10 grid grid-cols-1 lg:grid-cols-2">

        {/* ================================= */}
        {/* LEFT SIDE - BRANDING PANEL */}
        {/* ================================= */}

        <section className="relative h-65 sm:h-72.5 lg:h-full overflow-hidden bg-linear-to-br from-[#dce8dc] via-[#aebfa5] to-[#657858]">

          {/* Background */}

          <div className="absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-[#344832]/50" />

          {/* Decorative organic shapes */}

          <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#f2f5e9]/30 blur-3xl" />

          <div className="absolute top-20 -right-24 w-80 h-80 rounded-full bg-[#d5dfc5]/40 blur-3xl" />

          <div className="absolute bottom-0 left-0 w-full h-[45%] bg-linear-to-t from-[#354b36]/30 to-transparent" />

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


          {/* Career illustration */}

          <div className="absolute z-10 inset-0 flex items-center justify-center pt-10 lg:pt-0">

            <div className="relative w-75 h-47.5 sm:w-95 sm:h-55 lg:w-110 lg:h-92.5">

              {/* Main illustration background */}

              <div className="absolute inset-x-5 top-4 bottom-2 rounded-[45%] bg-[#f0f2e6]/40 blur-2xl" />

              {/* Decorative circle */}

              <div className="absolute top-[8%] left-[18%] w-16 h-16 rounded-full bg-[#e7edda]/70" />

              {/* Plant */}

              <div className="absolute bottom-[14%] left-[5%] lg:left-[4%]">

                <div className="w-12 h-12 rounded-b-xl rounded-t-md bg-[#e8e8d8] border border-white/50" />

                <div className="absolute bottom-9 left-5 w-1 h-16 bg-[#596e4b] rounded-full" />

                <div className="absolute bottom-16 -left-1 w-7 h-4 rounded-full bg-[#718d61] -rotate-35" />

                <div className="absolute bottom-20 left-4 w-7 h-4 rounded-full bg-[#829b6d] rotate-35" />

                <div className="absolute bottom-12 left-5 w-7 h-4 rounded-full bg-[#9bac7e] -rotate-20" />

              </div>

              {/* Desk */}

              <div className="absolute bottom-[13%] left-[10%] right-[8%] h-3 rounded-full bg-[#6e765b] shadow-lg" />

              <div className="absolute bottom-0 left-[24%] w-2 h-[14%] bg-[#68765a] rounded-b-lg" />

              <div className="absolute bottom-0 right-[24%] w-2 h-[14%] bg-[#68765a] rounded-b-lg" />

              {/* Laptop */}

              <div className="absolute bottom-[17%] left-[31%] w-[39%] h-[28%] rounded-t-xl border-[5px] border-[#596b50] bg-[#f7f7ee] shadow-xl">

                <div className="absolute inset-2 rounded bg-[#e5eddf] overflow-hidden p-2">

                  <div className="w-1/2 h-1.5 rounded bg-[#849977] mb-2" />

                  <div className="flex gap-1.5">

                    <div className="w-1/2 h-8 rounded bg-[#bdcbb1]" />

                    <div className="flex-1 space-y-1">

                      <div className="h-1 rounded bg-[#8b9c7d]" />

                      <div className="h-1 rounded bg-[#c0cbb6]" />

                      <div className="h-1 rounded bg-[#c0cbb6]" />

                    </div>

                  </div>

                </div>

                <div className="absolute -bottom-2 -left-2 -right-2 h-2 rounded-full bg-[#68765a]" />

              </div>

              {/* Person's head */}

              <div className="absolute bottom-[47%] left-[43%] w-12 h-13.25 lg:w-15.5 lg:h-17 rounded-[45%] bg-[#c58d69] z-10">

                {/* Hair */}

                <div className="absolute -top-2 left-0 w-full h-6 rounded-t-full bg-[#424b3b]" />

              </div>

              {/* Person's body */}

              <div className="absolute bottom-[16%] left-[35%] w-26.25 h-22.5 lg:w-33.75 lg:h-30 rounded-t-[48%] bg-[#687d5c] shadow-lg" />

              {/* Floating application card */}

              <div className="absolute top-[20%] right-[1%] lg:right-[3%] bg-white/85 backdrop-blur-lg border border-white rounded-xl p-3 shadow-xl rotate-3">

                <div className="flex items-center gap-2">

                  <div className="w-8 h-8 rounded-lg bg-[#e7eee1] flex items-center justify-center text-[#617754]">

                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="4" y="3" width="16" height="18" rx="2" />
                      <path d="M8 8h8M8 12h8M8 16h5" />
                    </svg>

                  </div>

                  <div>

                    <p className="text-[10px] font-bold text-[#46563e]">
                      Applications
                    </p>

                    <p className="text-[9px] text-[#84917b]">
                      Stay organized
                    </p>

                  </div>

                </div>

              </div>

              {/* Floating progress card */}

              <div className="absolute bottom-[35%] left-[0%] lg:left-[1%] bg-white/85 backdrop-blur-lg border border-white rounded-xl p-3 shadow-xl -rotate-3">

                <div className="flex items-center gap-2">

                  <div className="w-8 h-8 rounded-full bg-[#e5eddf] flex items-center justify-center text-[#657b56]">

                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="m4 16 5-5 4 3 7-8" />
                      <path d="M15 6h5v5" />
                    </svg>

                  </div>

                  <div>

                    <p className="text-[10px] font-bold text-[#46563e]">
                      Career progress
                    </p>

                    <p className="text-[9px] text-[#84917b]">
                      One step at a time
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>


          {/* Bottom message */}

          <div className="absolute z-20 bottom-5 left-6 right-6 lg:bottom-8 lg:left-9 lg:right-9">

            <p className="text-white/70 text-xs sm:text-sm max-w-sm leading-relaxed font-medium">
              Build your career journey with clarity. Track opportunities,
              stay organized, and move closer to your next goal.
            </p>

            <div className="hidden lg:flex items-center gap-2 mt-4">

              <div className="w-8 h-1 rounded-full bg-[#40543a]" />

              <div className="w-3 h-1 rounded-full bg-white/60" />

              <div className="w-3 h-1 rounded-full bg-white/60" />

            </div>

          </div>

        </section>


        {/* ================================= */}
        {/* RIGHT SIDE - SIGNUP FORM */}
        {/* ================================= */}

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12 xl:px-16 lg:py-8 bg-[#fffefa]">

          <div className="w-full max-w-97.5 mx-auto">

            {/* Heading */}

            <div className="mb-6">

              
              <h1 className="text-3xl font-bold tracking-tight text-[#303b2d]">
                Create account
              </h1>

              <p className="text-sm text-[#7c8576] mt-2 leading-relaxed">
                Start organizing your job search and take control
                of your career journey.
              </p>

            </div>


            {/* Error Banner */}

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


            {/* Signup Form */}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Full Name */}

              <div className="space-y-1.5">

                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-[#485442]"
                >
                  Full name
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
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21a7 7 0 0 1 14 0" />
                    </svg>

                  </div>

                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 bg-[#f5f6f1] border border-[#e3e7dc] rounded-lg text-sm text-[#394334] placeholder-[#a5ad9e] outline-none transition-all duration-200 focus:bg-white focus:border-[#82956d] focus:ring-4 focus:ring-[#82956d]/10"
                    required
                  />

                </div>

              </div>


              {/* Email */}

              <div className="space-y-1.5">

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
                    id="email"
                    type="email"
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

              <div className="space-y-1.5">

                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-[#485442]"
                >
                  Password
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
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      <path d="M12 14v3" />
                    </svg>

                  </div>

                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 bg-[#f5f6f1] border border-[#e3e7dc] rounded-lg text-sm text-[#394334] placeholder-[#a5ad9e] outline-none transition-all duration-200 focus:bg-white focus:border-[#82956d] focus:ring-4 focus:ring-[#82956d]/10"
                    required
                  />

                </div>

              </div>


              {/* Confirm Password */}

              <div className="space-y-1.5">

                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-semibold text-[#485442]"
                >
                  Confirm password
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
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      <path d="M12 14v3" />
                    </svg>

                  </div>

                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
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
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                    <span>Creating Account...</span>
                  </>

                ) : (

                  <span>Create Account</span>

                )}

              </button>

            </form>


            {/* Registration Link */}

            <div className="mt-6">

              <div className="flex items-center gap-3">

                <div className="flex-1 border-t border-[#e5e8df]" />

                <span className="text-[10px] font-semibold tracking-wider text-[#9ba591] whitespace-nowrap">
                  ALREADY REGISTERED?
                </span>

                <div className="flex-1 border-t border-[#e5e8df]" />

              </div>

              <p className="text-center text-sm text-[#7c8576] mt-5">

                Already have an account?{" "}

                <Link
                  href="/auth/login"
                  className="font-semibold text-[#61784f] hover:text-[#405b38] transition-colors"
                >
                  Sign in
                </Link>

              </p>

            </div>


            {/* Security Note */}

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#9ba591] text-center">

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

              Your information is securely protected.

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}
