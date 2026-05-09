"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";
import { COLLAGE_IMAGES } from "@/lib/constants";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    // Simulated auth — in production replace with Firebase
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
      router.push("/browse");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#141414]">
      {/* Background collage */}
      <div className="absolute inset-0 overflow-hidden opacity-25">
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
          <h1 className="text-3xl md:text-4xl font-bold mb-7">Sign In</h1>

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
                placeholder=" "
                autoComplete="current-password"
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-netflix-red hover:bg-[#f40612] text-white font-semibold text-base py-3 rounded transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-netflix-light-gray cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-netflix-red bg-[#333] border-[#555]"
                />
                Remember me
              </label>
              <button type="button" className="text-netflix-light-gray hover:text-white/80 transition-colors">
                Need help?
              </button>
            </div>
          </form>

          <div className="mt-8 text-netflix-gray text-base">
            New to 2Net?{" "}
            <Link href="/signup" className="text-white hover:underline">
              Sign up now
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