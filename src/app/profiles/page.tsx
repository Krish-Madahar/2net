"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { cn } from "@/lib/utils";
import { PROFILE_COLORS, PROFILE_AVATARS } from "@/lib/constants";

export default function ProfilesPage() {
  const { user, setCurrentProfile } = useAuthStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  const [selectedColor, setSelectedColor] = useState(PROFILE_COLORS[0]);
  const router = useRouter();

  const profiles = user?.profiles || [];

  const handleSelectProfile = (profile: (typeof profiles)[0]) => {
    setCurrentProfile(profile);
    router.push("/browse");
  };

  const handleAddProfile = () => {
    if (!newProfileName.trim()) return;
    // In production, update Firestore. For now, add locally.
    if (user) {
      user.profiles.push({
        id: "p" + Date.now(),
        name: newProfileName.trim(),
        avatarUrl: PROFILE_AVATARS[0],
        color: selectedColor,
        isKids: false,
      });
    }
    setIsAdding(false);
    setNewProfileName("");
  };

  return (
    <div className="bg-[#141414] min-h-screen flex items-center justify-center p-4">
      <div className="max-w-[900px] w-full">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-light text-center mb-10 md:mb-14"
        >
          Who&apos;s watching?
        </motion.h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {profiles.map((profile, i) => (
            <motion.button
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleSelectProfile(profile)}
              className="group flex flex-col items-center gap-3 w-28 md:w-36"
            >
              <div
                className="w-24 h-24 md:w-32 md:h-32 rounded-md overflow-hidden ring-4 ring-transparent group-hover:ring-white transition-all duration-200"
                style={{ backgroundColor: profile.color || "#333" }}
              >
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl md:text-4xl font-bold text-white/80">
                    {profile.name[0]?.toUpperCase()}
                  </div>
                )}
              </div>
              <span className="text-netflix-gray group-hover:text-white text-sm md:text-base transition-colors">
                {profile.name}
              </span>
            </motion.button>
          ))}

          {/* Add profile button */}
          {profiles.length < 5 && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: profiles.length * 0.1 }}
              onClick={() => setIsAdding(!isAdding)}
              className="flex flex-col items-center gap-3 w-28 md:w-36"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-md border-2 border-dashed border-white/30 hover:border-white flex items-center justify-center transition-colors">
                <Plus className="w-8 h-8 md:w-10 md:h-10 text-white/40" />
              </div>
              <span className="text-netflix-gray text-sm md:text-base">Add Profile</span>
            </motion.button>
          )}
        </div>

        {/* Add profile form */}
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-10 max-w-[400px] mx-auto bg-[#1a1a1a] rounded-lg p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Create Profile</h3>
            <input
              type="text"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              placeholder="Profile name"
              className="w-full bg-[#333] border border-white/10 rounded text-white px-4 py-3 outline-none focus:border-white/30 mb-4"
              autoFocus
            />

            <div className="flex gap-2 mb-4">
              {PROFILE_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-8 h-8 rounded-full transition-transform",
                    selectedColor === color ? "ring-2 ring-white scale-110" : "hover:scale-105"
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <button
              onClick={handleAddProfile}
              className="w-full bg-netflix-red hover:bg-[#f40612] text-white font-semibold py-2.5 rounded transition-colors"
            >
              Create Profile
            </button>
          </motion.div>
        )}

        {/* Manage profiles link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => router.push("/browse")}
            className="text-netflix-gray hover:text-white text-sm tracking-wider border border-netflix-gray hover:border-white px-6 py-2 rounded transition-all"
          >
            MANAGE PROFILES
          </button>
        </motion.div>
      </div>
    </div>
  );
}