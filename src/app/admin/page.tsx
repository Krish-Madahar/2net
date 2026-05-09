"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, Film, TrendingUp, Settings, Search,
  BarChart3, UserCheck, Shield, Trash2, Edit, Eye, Plus,
  ArrowUp, ArrowDown
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "content", label: "Content", icon: Film },
  { id: "users", label: "Users", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const STATS = [
  { label: "Total Users", value: "24,891", change: "+12%", up: true, icon: Users },
  { label: "Active Streams", value: "1,234", change: "+8%", up: true, icon: TrendingUp },
  { label: "Total Movies", value: "1,847", change: "+3%", up: true, icon: Film },
  { label: "Reports Today", value: "23", change: "-5%", up: false, icon: Shield },
];

const RECENT_USERS = [
  { id: 1, name: "Alex Johnson", email: "alex@email.com", plan: "Premium", status: "active", joined: "2026-05-01" },
  { id: 2, name: "Sarah Williams", email: "sarah@email.com", plan: "Standard", status: "active", joined: "2026-05-03" },
  { id: 3, name: "Mike Brown", email: "mike@email.com", plan: "Premium", status: "inactive", joined: "2026-04-28" },
  { id: 4, name: "Emily Davis", email: "emily@email.com", plan: "Standard with ads", status: "active", joined: "2026-05-05" },
  { id: 5, name: "Chris Lee", email: "chris@email.com", plan: "Premium", status: "active", joined: "2026-04-15" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchUser, setSearchUser] = useState("");

  const ActiveIcon = SIDEBAR_ITEMS.find((s) => s.id === activeTab)?.icon || LayoutDashboard;

  return (
    <div className="bg-[#0a0a0a] min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111] border-r border-white/10 flex-shrink-0 hidden lg:flex flex-col">
        <div className="px-6 py-6 border-b border-white/10">
          <h1 className="text-netflix-red font-bold text-xl">2Net Admin</h1>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-colors",
                activeTab === item.id
                  ? "bg-netflix-red/20 text-netflix-red font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" /> {item.label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-2.5">
            <div className="w-8 h-8 rounded-full bg-netflix-red/80 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-white/40">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="bg-[#111] border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold capitalize">{activeTab}</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-[#222] border border-white/10 rounded-lg text-white text-sm pl-9 pr-4 py-2 outline-none focus:border-white/30 w-64"
              />
            </div>
            <button className="bg-netflix-red hover:bg-[#f40612] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Movie
            </button>
          </div>
        </header>

        <div className="p-6">
          {/* Overview tab */}
          {activeTab === "overview" && (
            <div>
              {/* Stats grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-[#111] border border-white/10 rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-white/40 text-sm">{stat.label}</span>
                      <stat.icon className="w-4 h-4 text-white/30" />
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-bold">{stat.value}</span>
                      <span className={cn(
                        "text-xs font-medium flex items-center gap-0.5",
                        stat.up ? "text-green-400" : "text-red-400"
                      )}>
                        {stat.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                        {stat.change}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts placeholder */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                <div className="bg-[#111] border border-white/10 rounded-xl p-5">
                  <h3 className="font-medium mb-4">Streaming Activity</h3>
                  <div className="h-48 flex items-end gap-2 px-2">
                    {[60, 45, 80, 55, 90, 70, 85, 50, 75, 65, 95, 80].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center gap-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: i * 0.03, duration: 0.5 }}
                          className="w-full bg-netflix-red/60 hover:bg-netflix-red rounded-t-sm transition-colors"
                        />
                        <span className="text-[10px] text-white/30">{i + 1}h</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111] border border-white/10 rounded-xl p-5">
                  <h3 className="font-medium mb-4">Content Distribution</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Action", count: 342, color: "bg-netflix-red" },
                      { label: "Drama", count: 289, color: "bg-blue-500" },
                      { label: "Comedy", count: 245, color: "bg-yellow-500" },
                      { label: "Horror", count: 156, color: "bg-purple-500" },
                      { label: "Documentary", count: 134, color: "bg-green-500" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <span className="text-sm text-white/60 w-24">{item.label}</span>
                        <div className="flex-1 bg-[#222] rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(item.count / 350) * 100}%` }}
                            className={`h-full rounded-full ${item.color}`}
                          />
                        </div>
                        <span className="text-sm text-white/40 w-10 text-right">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent users table */}
              <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                  <h3 className="font-medium">Recent Users</h3>
                  <button className="text-sm text-netflix-light-gray hover:text-white transition-colors">
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-white/40">
                        <th className="px-5 py-3 font-medium">Name</th>
                        <th className="px-5 py-3 font-medium">Email</th>
                        <th className="px-5 py-3 font-medium">Plan</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                        <th className="px-5 py-3 font-medium">Joined</th>
                        <th className="px-5 py-3 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_USERS.map((user) => (
                        <tr key={user.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                          <td className="px-5 py-3 font-medium">{user.name}</td>
                          <td className="px-5 py-3 text-white/60">{user.email}</td>
                          <td className="px-5 py-3">{user.plan}</td>
                          <td className="px-5 py-3">
                            <span className={cn(
                              "text-xs px-2 py-0.5 rounded-full",
                              user.status === "active"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-white/10 text-white/40"
                            )}>
                              {user.status}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-white/40">{user.joined}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                                <Eye className="w-3.5 h-3.5 text-white/50" />
                              </button>
                              <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                                <Edit className="w-3.5 h-3.5 text-white/50" />
                              </button>
                              <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                                <Trash2 className="w-3.5 h-3.5 text-white/50" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Users tab */}
          {activeTab === "users" && (
            <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <h3 className="font-medium">All Users</h3>
                <div className="relative">
                  <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    placeholder="Search users..."
                    className="bg-[#222] border border-white/10 rounded text-white text-sm pl-9 pr-4 py-1.5 outline-none focus:border-white/30"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-white/40">
                      <th className="px-5 py-3 font-medium">Name</th>
                      <th className="px-5 py-3 font-medium">Email</th>
                      <th className="px-5 py-3 font-medium">Plan</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3 font-medium">Joined</th>
                      <th className="px-5 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_USERS.filter((u) =>
                      !searchUser || u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.email.toLowerCase().includes(searchUser.toLowerCase())
                    ).map((user) => (
                      <tr key={user.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                        <td className="px-5 py-3 font-medium">{user.name}</td>
                        <td className="px-5 py-3 text-white/60">{user.email}</td>
                        <td className="px-5 py-3">{user.plan}</td>
                        <td className="px-5 py-3">
                          <span className={cn(
                            "text-xs px-2 py-0.5 rounded-full",
                            user.status === "active"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-white/10 text-white/40"
                          )}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-white/40">{user.joined}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                              <Eye className="w-3.5 h-3.5 text-white/50" />
                            </button>
                            <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                              <Edit className="w-3.5 h-3.5 text-white/50" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {!["overview", "users"].includes(activeTab) && (
            <div className="bg-[#111] border border-white/10 rounded-xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white/20" />
              </div>
              <h3 className="text-lg font-medium mb-2 capitalize">{activeTab} Panel</h3>
              <p className="text-white/40 text-sm">This section is under development.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}