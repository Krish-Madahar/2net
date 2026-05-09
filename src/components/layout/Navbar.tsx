"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, ChevronDown, User, LogOut, HelpCircle, Pencil } from "lucide-react";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Navbar({ variant = "browse" }: { variant?: "landing" | "browse" }) {
  const { scrollDir, isTop } = useScrollDirection();
  const [showSearch, setShowSearch] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const visible = scrollDir === "up";

  useEffect(() => {
    const handleClickOutside = () => setShowProfileMenu(false);
    if (showProfileMenu) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [showProfileMenu]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{
        opacity: variant === "browse" ? (visible ? 1 : 0) : 1,
        y: 0,
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 px-4 md:px-12 py-3 flex items-center justify-between transition-colors duration-500",
        !isTop || variant === "landing"
          ? "bg-[#141414]/95 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.05)]"
          : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-2 md:gap-8">
        <Link href="/" className="flex-shrink-0">
          <h1 className="text-netflix-red font-bold text-2xl md:text-[28px] tracking-tight select-none cursor-pointer">
            2NET
          </h1>
        </Link>

        {variant === "browse" && (
          <>
            <div className="hidden lg:flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-netflix-light-gray hover:text-white/90 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-netflix-light-gray hover:text-white text-sm flex items-center gap-1"
            >
              Browse <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", isMobileMenuOpen && "rotate-180")} />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        {variant === "browse" && (
          <>
            <AnimatePresence>
              {showSearch ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 260, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="relative"
                >
                  <input
                    autoFocus
                    placeholder="Titles, people, genres"
                    className="w-full bg-black/80 border border-white/30 text-white text-sm px-4 py-1.5 outline-none rounded-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const val = (e.target as HTMLInputElement).value;
                        if (val.trim()) router.push(`/search?q=${encodeURIComponent(val.trim())}`);
                      }
                    }}
                    onBlur={() => setShowSearch(false)}
                  />
                </motion.div>
              ) : (
                <button
                  onClick={() => setShowSearch(true)}
                  className="text-netflix-light-gray hover:text-white transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </AnimatePresence>

            <button className="text-netflix-light-gray hover:text-white transition-colors hidden md:block" aria-label="Notifications">
              <Bell className="w-5 h-5" />
            </button>
          </>
        )}

        {variant === "landing" ? (
          <Link
            href="/login"
            className="bg-netflix-red hover:bg-[#f40612] text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
          >
            Sign In
          </Link>
        ) : (
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setShowProfileMenu(!showProfileMenu); }}
              className="flex items-center gap-2 group"
              aria-label="Profile menu"
            >
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-netflix-red to-red-700 flex items-center justify-center group-hover:ring-2 ring-white/20 transition-all">
                <User className="w-4 h-4" />
              </div>
              <ChevronDown
                className={cn(
                  "w-3 h-3 text-netflix-light-gray transition-transform duration-200",
                  showProfileMenu && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 top-12 w-56 bg-black/95 border border-white/10 rounded-sm shadow-2xl py-2"
                >
                  <button
                    onClick={() => { router.push("/profiles"); setShowProfileMenu(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition-colors"
                  >
                    <Pencil className="w-4 h-4" /> Manage Profiles
                  </button>
                  <button
                    onClick={() => { router.push("/account"); setShowProfileMenu(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition-colors"
                  >
                    <User className="w-4 h-4" /> Account
                  </button>
                  <button
                    onClick={() => { router.push("/my-list"); setShowProfileMenu(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition-colors"
                  >
                    <HelpCircle className="w-4 h-4" /> Help Center
                  </button>
                  <hr className="border-white/10 my-1" />
                  <button
                    onClick={() => { router.push("/"); setShowProfileMenu(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign out of 2Net
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Mobile nav menu */}
      <AnimatePresence>
        {isMobileMenuOpen && variant === "browse" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 bg-[#141414]/98 backdrop-blur-md border-t border-white/10 lg:hidden z-50"
          >
            <div className="px-6 py-3 flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm text-netflix-light-gray hover:text-white py-2 block transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}