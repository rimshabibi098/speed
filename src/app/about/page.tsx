"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard"; // Tumhara existing component

export default function AboutPage() {
  const stats = [
    { label: "Elite Cars", value: "500+" },
    { label: "Happy Clients", value: "10k+" },
    { label: "Cities", value: "25+" },
    { label: "Support", value: "24/7" },
  ];

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Hero Section --- */}
        <section className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          >
            Driving the Future
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Hum sirf gaadiyan nahi bechte, hum ek lifestyle deliver karte hain. 
            Experience the ultimate luxury and speed with our premium collection.
          </motion.p>
        </section>

        {/* --- Stats Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center group transition-all hover:border-cyan-500/50"
            >
              <h3 className="text-3xl font-bold text-cyan-400 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                {stat.value}
              </h3>
              <p className="text-gray-500 text-sm uppercase tracking-widest mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* --- Content Section --- */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-white border-l-4 border-pink-500 pl-4">
              Our Mission
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Hamara vision simple hai: Premium automobile access ko aasaan aur secure banana. 
              Chahe wo Supercars hon ya Luxury Sedans, hum quality aur transparency par koi compromise nahi karte.
            </p>
            <ul className="space-y-4">
              {['Verified High-End Inventory', 'Transparent Pricing', 'Instant Booking'].map((item, idx) => (
                <li key={idx} className="flex items-center text-gray-300">
                  <span className="h-2 w-2 bg-cyan-500 rounded-full mr-3 shadow-[0_0_10px_#06b6d4]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
             initial={{ x: 50, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="relative group"
          >
            {/* RGB Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10">
              <img 
                src="/cars/about-hero.jpg" // Public folder mein ek achi image rakh dena
                alt="Showroom" 
                className="w-full h-[400px] object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
}