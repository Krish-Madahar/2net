"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Check } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";
import { COLLAGE_IMAGES } from "@/lib/constants";

const passwordRules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /[0-9]/.test(p) },
  { label: "One special character", test: (p: string) => /[!@#$%^&*]/.test(p) },
];

export default function SignUpContent() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const { setUser } = useAuthStore();

  const passwordStrength = passwordRules.filter((r) => r.test(password)).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (passwordStrength < 4) {
      setError("Please meet all password requirements.");
      return;
    }

    setIsLoading(true);

    // Simulated auth — replace with Firebase in production
    setTimeout(() => {
      setUser({
        uid: "mock-uid-" + Date.now(),
        email: email.trim(),
        displayName: email.split("@")[0],
        profiles: [
          { id: "p1", name: email.split("@")[0], avatarUrl: "", color: "#E50914", isKids: false },
        ],
        currentProfileId: "p1",
        watchlist: [],
        recentlyWatched: [],
        createdAt: Date.now(),
      });
      setIsLoading(false);
      router.push("/profiles");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#141414]">
      {/* Background collage */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1 p-1">
          {Array.from({ length: 24 }).map((_, i) => (
            <img
              key={i}
              src={COLLAGE_IMAGES[i % COLLAGE_IMAGES.length]}
              alt=""
              className="w-full aspect-[2/3] object-cover rounded-sm"
              loading="lazy"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/80 to-transparent" />
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 px-4 md:px-14 py-6">
        <Link href="/" className="text-netflix-red font-bold text-2xl md:text-[28px] tracking-tight">
          2NET
        </Link>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[450px] mx-4"
      >
        <div className="glass-form rounded-lg px-8 py-12 md:px-16 md:py-14">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Create Account</h1>
          <p className="text-netflix-light-gray mb-6">
            Enter your details to start watching today.
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-netflix-red/20 border border-netflix-red/40 text-white text-sm rounded px-4 py-3 mb-4"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                autoComplete="email"
                className={cn(
                  "w-full bg-[#333] border border-[#333] rounded-md text-white text-base px-4 pt-6 pb-2 outline-none focus:bg-[#454545] focus:border-white/30 transition-all peer",
                  email && "bg-[#454545]"
                )}
              />
              <label className="absolute left-4 top-4 text-netflix-light-gray text-base pointer-events-none transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                Email
              </label>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder=" "
                autoComplete="new-password"
                className={cn(
                  "w-full bg-[#333] border border-[#333] rounded-md text-white text-base px-4 pt-6 pb-2 pr-12 outline-none focus:bg-[#454545] focus:border-white/30 transition-all peer",
                  password && "bg-[#454545]"
                )}
              />
              <label className="absolute left-4 top-4 text-netflix-light-gray text-base pointer-events-none transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-4 text-netflix-gray hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Password strength rules */}
            {focused && password && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-1.5"
              >
                {passwordRules.map((rule) => {
                  const passed = rule.test(password);
                  return (
                    <div key={rule.label} className="flex items-center gap-2 text-xs">
                      <div className={cn(
                        "w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0",
                        passed ? "bg-green-500/20 text-green-500" : "bg-white/10 text-white/40"
                      )}>
                        {passed && <Check className="w-2.5 h-2.5" />}
                      </div>
                      <span className={passed ? "text-green-400" : "text-netflix-gray"}>
                        {rule.label}
                      </span>
                    </div>
                  );
                })}
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors",
                        passwordStrength >= level
                          ? level <= 2
                            ? "bg-netflix-red"
                            : level === 3
                            ? "bg-yellow-500"
                            : "bg-green-500"
                          : "bg-[#333]"
                      )}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-netflix-red hover:bg-[#f40612] text-white font-semibold text-base py-3 rounded transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="mt-8 text-netflix-gray text-base">
            Already have an account?{" "}
            <Link href="/login" className="text-white hover:underline">
              Sign in
            </Link>
            .
          </div>

          <p className="mt-3 text-xs text-netflix-gray">
            This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.
          </p>
        </div>
      </motion.div>
    </div>
  );
}