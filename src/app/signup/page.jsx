"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiMail, FiUser, FiLock } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { toast } from "react-toastify";

export default function SignupPage() {

  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(form.password)) {
      newErrors.password =
        "Must be 8+ chars with upper & lower case letters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const plan = form.role === 'seeker' ? 'seeker_free' : 'recruiter_free';

    try {
      const res = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        plan,
      });

      // ❌ If error from Better Auth
      if (res?.error) {
        toast.error(res.error.message || "Registration failed");
        return;
      }

      // ✅ immediately destroy session
      await authClient.signOut();

      toast.success("Account created successfully!");

      // ❗ IMPORTANT: DO NOT LOG USER IN — just redirect
      setTimeout(() => {
        router.push(redirectTo);
      }, 1000);

    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
      try {
        await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
        });
      } catch (error) {
        console.error(error);
        toast.error("Google sign in failed");
      }
    };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-28">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-white text-center">
          Signup
        </h1>

        <p className="text-center text-sm text-gray-400 mt-2">
          Create your account to explore jobs
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          {/* Name */}
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2">
              <FiUser className="text-gray-400" />
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-transparent text-white outline-none"
              />
            </div>
            {errors.name && (
              <p className="text-xs text-red-400 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2">
              <FiMail className="text-gray-400" />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-transparent text-white outline-none"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-400 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2">
              <FiLock className="text-gray-400" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full bg-transparent text-white outline-none"
              />
            </div>

            {/* helper text */}
            <p className="mt-1 text-[11px] text-gray-500">
              Must be 8+ chars with uppercase and lowercase letters
            </p>

            {errors.password && (
              <p className="text-xs text-red-400 mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* User Type */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4">
            <p className="mb-3 text-sm font-medium text-white">
              I am signing up as
            </p>

            <div className="flex gap-6">
              {/* Job Seeker */}
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="seeker"
                  checked={form.role === "seeker"}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                  }
                  className="h-4 w-4 accent-violet-600"
                />
                <span className="text-sm text-white">Job Seeker</span>
              </label>

              {/* Recruiter */}
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={form.role === "recruiter"}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                  }
                  className="h-4 w-4 accent-violet-600"
                />
                <span className="text-sm text-white">Recruiter</span>
              </label>
            </div>

            {/* Helper text */}
            <p className="mt-2 text-[11px] text-gray-500">
              Choose your role carefully. You can’t change it later.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-violet-600 py-2 text-white font-semibold hover:bg-violet-500 transition"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <a href={`/login?redirect=${redirectTo}`} className="text-violet-400 hover:underline">
            Login
          </a>
        </p>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-gray-500">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Google */}
        <button 
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/40 py-2 text-white hover:bg-white/5 transition">
          <Image
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            height={5}
            width={5}
            className="w-5 h-5"
            alt="Google"
          />
          Sign up with Google
        </button>

      </div>
    </div>
  );
}