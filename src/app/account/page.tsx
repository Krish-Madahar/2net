"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Mail, Lock, CreditCard, LogOut, Shield, HelpCircle, Bell, Monitor, Smartphone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "membership", label: "Membership", icon: CreditCard },
  { id: "security", label: "Security & Privacy", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "devices", label: "Manage Devices", icon: Smartphone },
  { id: "help", label: "Help Center", icon: HelpCircle },
];

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState("profile");
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const ActiveIcon = MENU_ITEMS.find((m) => m.id === activeTab)?.icon || User;

  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar variant="browse" />

      <div className="pt-24 md:pt-28 px-4 md:px-14 pb-8">
        <div className="max-w-[1000px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-4xl font-light mb-8"
          >
            Account
          </motion.h1>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:w-56 flex-shrink-0"
            >
              <nav>
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-sm rounded transition-colors mb-1",
                      activeTab === item.id
                        ? "bg-white/10 text-white font-medium"
                        : "text-netflix-light-gray hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon className="w-4 h-4" /> {item.label}
                  </button>
                ))}
                <hr className="border-white/10 my-3" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-netflix-light-gray hover:text-netflix-red transition-colors rounded hover:bg-white/5"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </nav>
            </motion.div>

            {/* Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <div className="bg-[#1a1a1a] rounded-lg border border-white/10 p-6 md:p-8">
                {activeTab === "profile" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-6">Edit Profile</h2>

                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded bg-netflix-red/80 flex items-center justify-center">
                        <User className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="font-medium">{user?.email}</p>
                        <p className="text-netflix-gray text-sm">Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className="text-netflix-light-gray text-sm block mb-1.5">Display Name</label>
                        <input
                          type="text"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full bg-[#333] border border-white/10 rounded text-white px-4 py-3 outline-none focus:border-white/30"
                        />
                      </div>
                      <div>
                        <label className="text-netflix-light-gray text-sm block mb-1.5">Email</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#333] border border-white/10 rounded text-white px-4 py-3 outline-none focus:border-white/30"
                        />
                      </div>
                      <button
                        onClick={handleSave}
                        className="bg-netflix-red hover:bg-[#f40612] text-white font-semibold px-8 py-2.5 rounded transition-colors"
                      >
                        {saved ? "Saved!" : "Save Changes"}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "membership" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-2">Membership & Billing</h2>
                    <p className="text-netflix-gray text-sm mb-6">Manage your plan and billing details.</p>
                    <div className="bg-[#222] rounded p-5 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/60 text-sm">Current Plan</span>
                        <span className="text-white font-semibold">Premium</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/60 text-sm">Monthly Price</span>
                        <span className="text-white font-semibold">$24.99</span>
                      </div>
                    </div>
                    <button className="text-netflix-light-gray hover:text-white text-sm underline transition-colors">
                      Change plan
                    </button>
                  </div>
                )}

                {activeTab === "security" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-2">Security & Privacy</h2>
                    <p className="text-netflix-gray text-sm mb-6">Manage your password and privacy settings.</p>
                    <button className="bg-white/10 hover:bg-white/20 text-white py-2.5 px-6 rounded transition-colors text-sm">
                      Change Password
                    </button>
                  </div>
                )}

                {activeTab === "notifications" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-6">Notification Settings</h2>
                    {["Email notifications", "Push notifications", "SMS notifications"].map((n) => (
                      <label key={n} className="flex items-center justify-between py-3 border-b border-white/10 cursor-pointer">
                        <span className="text-sm">{n}</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-netflix-red" />
                      </label>
                    ))}
                  </div>
                )}

                {activeTab === "devices" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-2">Manage Devices</h2>
                    <p className="text-netflix-gray text-sm mb-4">Devices signed in to your account.</p>
                    <div className="space-y-3">
                      {[{ device: "Chrome - Windows", lastActive: "Now" }, { device: "iPhone 15", lastActive: "2 days ago" }, { device: "Samsung TV", lastActive: "5 days ago" }].map((d) => (
                        <div key={d.device} className="flex items-center justify-between bg-[#222] rounded p-4">
                          <div>
                            <p className="text-sm font-medium">{d.device}</p>
                            <p className="text-xs text-netflix-gray">Last active: {d.lastActive}</p>
                          </div>
                          <button className="text-xs text-netflix-light-gray hover:text-white underline transition-colors">
                            Sign out
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "help" && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-semibold mb-4">Help Center</h2>
                    <p className="text-netflix-gray text-sm mb-4">Find answers to common questions.</p>
                    <div className="space-y-2">
                      {["How to reset your password", "Billing questions", "Streaming issues", "Account settings"].map((q) => (
                        <button key={q} className="w-full text-left text-sm text-white/70 hover:text-white py-2 transition-colors">
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!MENU_ITEMS.find((m) => m.id === activeTab) && (
                  <p className="text-netflix-gray">Setting coming soon.</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}