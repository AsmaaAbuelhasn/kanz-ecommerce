
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/Context/ToastContext";
import signUpSchema from "@/Schema/SignUpSchema";
import type SignUpValues from "@/Types/SignUp";
import signUp from "@/CallApi/SignUp.action";
import {
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
} from "react-icons/fi";
import InputComponent from "../InputComponent";
import { signIn } from "next-auth/react";

type SignUpResponse = {
  message?: string;
  token?: string;
  user?: {
    name: string;
    email: string;
  };
};

export default function SignUpForm() {
  const router = useRouter();
  const { showSuccess } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

const form = useForm<SignUpValues>({
  resolver: zodResolver(signUpSchema),
  defaultValues: {
    name: "",
    email: "",
    phone: "",
    password: "",
    rePassword: "",
  },
   mode: "onSubmit",
  reValidateMode: "onChange",
});
/* async function onSubmit(values: SignUpValues) {
  try {
    const data = (await signUp(values)) as SignUpResponse;

    if (data.token && data.user?.name && data.user.email) {
      loginUser(
        { name: data.user.name, email: data.user.email },
        data.token,
      );
    }

    showSuccess("Account created successfully.");
    router.push("/");

  } catch (error) {
    form.setError("root.server", {
      type: "server",
      message:
        error instanceof Error
          ? error.message
          : "Signup failed",
    });
  }
}*/

async function onSubmit(values: SignUpValues) {
  try {
    // 1. Create account using Signup API
    await signUp(values);

    // 2. Create NextAuth session
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    // 3. Check authentication result
    if (!result?.ok) {
      throw new Error(
        "Account created successfully, but automatic login failed. Please login manually."
      );
    }

    // 4. Success
    showSuccess("Account created successfully.");

    router.push("/");

  } catch (error) {
    form.setError("root.server", {
      type: "server",
      message:
        error instanceof Error
          ? error.message
          : "Signup failed",
    });
  }
}

  const inputClass =
    "h-12 rounded-xl border-[#DED6C8] bg-white/70 pl-11 pr-4 text-[#242321] placeholder:text-[#999084] focus-visible:ring-[#C6A66B] focus-visible:border-[#C6A66B]";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#A98952]";

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#F7F4ED] px-5 py-10  md:px-10">

      <div className="w-full max-w-[500px] ">

        {/* Mobile Logo */}
        <Link href="/" className="mb-8 block text-center lg:hidden">
          <h1 className="font-heading text-5xl tracking-[5px] text-[#C6A66B]">
            KANZ
          </h1>
          <p className="mt-1 text-[10px] tracking-[4px] text-[#77736B]">
            A WORLD OF TREASURES
          </p>
        </Link>

        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="text-xs font-medium tracking-[4px] text-[#C6A66B]">
            JOIN OUR WORLD
          </span>

          <h2 className="mt-3 font-heading text-4xl font-semibold text-[#242321] md:text-5xl">
            Create Your Account
          </h2>

          <p className="mt-3 text-sm text-[#77736B]">
            Discover a world of treasures waiting for you.
          </p>
        </div>

        {/* Form */}
        

  <form
    onSubmit={form.handleSubmit(onSubmit)}
    className="space-y-4"
  >
    {/* Name */}
   <InputComponent 
    name="name"
  control={form.control}
  label="Full Name"
  placeholder="Enter your full name"
  autoComplete="name"
    icon={FiUser}
 />

    {/* Email */}
   <InputComponent
  name="email"
  control={form.control}
  label="Email Address"
  placeholder="Enter your email"
  type="email"
  autoComplete="email"
  icon={FiMail}
   />

    {/* Phone */}
  <InputComponent
    name="phone"
  control={form.control}
  label="Phone Number"
  placeholder="Enter your phone number"
  type="tel"
  autoComplete="tel"
  icon={FiPhone}

/>

    {/* Password */}
    <InputComponent 
      name="password"
  control={form.control}
  label="Password"
  placeholder="Create a password"
  type="password"
  autoComplete="new-password"
    icon={FiLock}

/>


    {/* Confirm Password */}
   <InputComponent
     name="rePassword"
  control={form.control}
  label="Confirm Password"
  placeholder="Confirm your password"
  type="password"
  autoComplete="new-password"
    icon={FiLock}

/>
    {/* API Error */}
    {form.formState.errors.root?.server && (
      <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
        {form.formState.errors.root.server.message}
      </p>
    )}

    {/* Submit */}
    <Button
      type="submit"
      disabled={form.formState.isSubmitting}
      className="h-13 w-full rounded-full bg-[#C6A66B] text-base font-semibold text-white transition hover:bg-[#A98952] disabled:opacity-60"
    >
      {form.formState.isSubmitting
        ? "Creating Account..."
        : "Create Account"}

      {!form.formState.isSubmitting && (
        <FiArrowRight className="ml-2" />
      )}
    </Button>
  </form>



        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-[#77736B]">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-[#A98952] hover:underline"
          >
            Log In
          </Link>
        </p>

      </div>
    </section>
  );
}
