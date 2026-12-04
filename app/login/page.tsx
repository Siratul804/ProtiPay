"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/ui/button";

const DEMO_EMAIL = "merchant@protipay.com";
const DEMO_PASSWORD = "protipay123";

export default function LoginPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#F5F6F8_0%,#EEF3FB_100%)] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#7898C7]/25 bg-white p-6 shadow-[0_20px_60px_rgba(23,43,77,0.10)] sm:p-9">
        <BrandLogo size="footer" className="mx-auto w-fit" />

        <div className="mt-9 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#345C9C]">
            Welcome back
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#172B4D]">
            Sign in to ProtiPay
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#42526E]">
            Your demo account credentials are filled in. Sign in to open your
            merchant dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#172B4D]"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              defaultValue={DEMO_EMAIL}
              required
              className="h-12 w-full rounded-xl border border-[#7898C7]/35 bg-white px-4 text-sm text-[#172B4D] outline-none transition focus:border-[#345C9C] focus:ring-4 focus:ring-[#345C9C]/10"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#172B4D]"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              defaultValue={DEMO_PASSWORD}
              required
              className="h-12 w-full rounded-xl border border-[#7898C7]/35 bg-white px-4 text-sm text-[#172B4D] outline-none transition focus:border-[#345C9C] focus:ring-4 focus:ring-[#345C9C]/10"
            />
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-xl bg-[#345C9C] text-sm font-bold text-white hover:bg-[#28497E]"
          >
            Login
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#42526E]">
          New to ProtiPay?{" "}
          <Link href="/" className="font-semibold text-[#345C9C] hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
