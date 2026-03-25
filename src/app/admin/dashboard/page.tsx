"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Car, 
  MessageSquare, 
  Users, 
  PlusCircle, 
  Settings, 
  LogOut,
  TrendingUp,
  DollarSign
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  const stats = [
    { label: "Total Cars", value: "24", icon: <Car size={20} />, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Pending Reviews", value: "12", icon: <MessageSquare size={20} />, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Site Visits", value: "1.2k", icon: <Users size={20} />, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { label: "Revenue Est.", value: "$4.2M", icon: <DollarSign size={20} />, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="min-h-screen bg-[#020202] text-white flex">
      
      {/* --- Sidebar Navigation --- */}
      <aside className="w-64 border-r border-white/5 bg-white/[0.02] backdrop-blur-xl hidden md:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]" />
          <span className="font-bold text-xl tracking-tight">ARM Admin</span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { name: "Dashboard", icon: <LayoutDashboard size={18} />, active: true },
            { name: "Inventory", icon: <Car size={18} />, active: false },
            { name: "Feedbacks", icon: <MessageSquare size={18} />, active: false },
            { name: "Settings", icon: <Settings size={18} />, active: false },
          ].map((item) => (
            <button 
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-gray-500 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.icon} {item.name}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => router.push("/admin")}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all mt-auto"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, Ayyan</h1>
            <p className="text-gray-500">Yahan aap apne showroom ki har activity control kar sakte hain.</p>
          </div>
          <button className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cyan-400 hover:text-white transition-all shadow-xl">
            <PlusCircle size={20} /> Add New Car
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-sm"
            >
              <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                {stat.icon}
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section: Recent Activity & Inventory Preview */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Inventory Table Preview */}
          <div className="lg:col-span-2 bg-white/[0.03] border border-white/5 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Recent Inventory</h3>
              <button className="text-cyan-400 text-sm hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-500 text-sm border-b border-white/5">
                    <th className="pb-4 font-medium">Car Name</th>
                    <th className="pb-4 font-medium">Category</th>
                    <th className="pb-4 font-medium">Price</th>
                    <th className="pb-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { name: "Lamborghini Huracan", cat: "Supercar", price: "$250k", status: "In Stock" },
                    { name: "Rolls Royce Ghost", cat: "Luxury", price: "$450k", status: "Sold" },
                    { name: "Tesla Model S", cat: "Electric", price: "$90k", status: "In Stock" },
                  ].map((car, i) => (
                    <tr key={i} className="border-b border-white/5 last:border-0">
                      <td className="py-4 font-semibold">{car.name}</td>
                      <td className="py-4 text-gray-400">{car.cat}</td>
                      <td className="py-4 text-cyan-400 font-bold">{car.price}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-black ${car.status === 'Sold' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                          {car.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white/[0.03] border border-white/5 rounded-3xl p-6">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-purple-400" /> Recent Activity
            </h3>
            <div className="space-y-6">
              {[
                { user: "Zubair", action: "added a review", time: "2 mins ago" },
                { user: "Admin", action: "updated Bugatti price", time: "1 hour ago" },
                { user: "Hamza", action: "sent a message", time: "3 hours ago" },
              ].map((act, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 ring-4 ring-cyan-500/10" />
                  <div>
                    <p className="text-sm"><span className="font-bold">{act.user}</span> {act.action}</p>
                    <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-tighter">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}