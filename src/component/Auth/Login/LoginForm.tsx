
"use client";

import { useState } from "react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/Context/AuthContext";
import { useToast } from "@/Context/ToastContext";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import loginSchema from "@/Schema/LoginSchema";
import type LoginValues from "@/Types/Login";
import InputComponent from "@/component/Auth/InputComponent";
import { signIn } from "next-auth/react";

export default function LoginForm() {
  const router = useRouter();
  const { showSuccess } = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    handleSubmit,
    control,
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });



  async function onSave(values: LoginValues) {
    //auth option function 
    const response = await signIn("credentials", { ...values, redirect: false, callbackUrl: "/" })
    console.log(response)
    try {
      setLoading(true);
      setError("");

      //   const data = await login(values);
      // console.log(data);

      // loginUser(data.user, data.token);

      // if (data.token) {
      //    localStorage.setItem("token", data.token);
      // }

      // if (rememberMe) {
      //  localStorage.setItem("rememberedEmail", values.email);
      //  } else {
      //  localStorage.removeItem("rememberedEmail");
    
      if (response?.ok) {


        showSuccess("Signed in successfully.");
        setTimeout(() => {
          router.push("/");

        }, 4000)
      }
      if (!response?.ok) {
        setError(response?.error || null)
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F4ED] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Login Card */}
        <div className="bg-white/80 rounded-[28px] border border-[#DED6C8]/70 shadow-xl shadow-[#242321]/5 p-7 sm:p-10">

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-heading text-4xl font-semibold text-[#242321]">
              Welcome Back
            </h1>

            <p className="text-[#77736B] text-sm mt-3">
              Sign in to discover your world of treasures.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSave)}
            className="space-y-5"
          >

            <InputComponent
              name="email"
              control={control}
              label="Email Address"
              placeholder="Enter your email"
              type="email"
              autoComplete="email"
              icon={FiMail}
            />

            <InputComponent
              name="password"
              control={control}
              label="Password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              icon={FiLock}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A98952] hover:text-[#242321] transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              }
            />

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-2 text-sm">

              <label className="flex items-center gap-2 text-[#77736B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#C6A66B] w-4 h-4"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-[#A98952] hover:text-[#242321] transition font-medium"
              >
                Forgot Password?
              </Link>

            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-xl p-3">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#242321] text-white font-medium hover:bg-[#C6A66B] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          {/* Register Link */}
          <div className="text-center mt-7 text-sm text-[#77736B]">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-[#A98952] font-semibold hover:text-[#242321] transition"
            >
              Create Account
            </Link>
          </div>

        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-[#77736B] hover:text-[#A98952] transition"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
