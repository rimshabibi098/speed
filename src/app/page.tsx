"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Components Import
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import GlassCard from "@/components/GlassCard";
import RGBButton from "@/components/RGBButton";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";

// Utils & Icons
import { CAR_CATEGORIES } from "@/utils/constants";
import { ArrowUpRight, Gauge, Zap, ShieldCheck } from "lucide-react";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fake Loading Effect for Premium Feel
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
      <AnimatePresence>
        {loading ? (
          <Loader key="loader" />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* --- Navigation --- */}
            <Navbar />

            {/* --- Hero Section (The Entrance) --- */}
            <HeroSection />

            {/* --- Inventory Section --- */}
            <section id="inventory" className="py-24 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-cyan-400 text-xs font-black uppercase tracking-[0.5em]"
                >
                  Premium Collection
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-6xl font-black italic uppercase mt-4"
                >
                  Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-400 to-white">Fleet</span>
                </motion.h2>
              </div>

              {/* Category Filter Component */}
              <CategoryFilter 
                categories={[...CAR_CATEGORIES]} 
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              {/* --- Dynamic Car Grid --- */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <GlassCard key={item} className="p-4 group" glowColor="cyan">
                    <div className="relative aspect-video rounded-3xl overflow-hidden bg-white/5 mb-6">
                      <img 
                        src={`/car-${item}.png`} // Make sure images exist or use placeholders
                        alt="Car" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold">
                        NEW ARRIVAL
                      </div>
                    </div>

                    <div className="px-2">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-black uppercase italic">Audi R8 V10</h3>
                          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Supercar • 2024</p>
                        </div>
                        <span className="text-cyan-400 font-black text-lg">$160k</span>
                      </div>

                      {/* Specs Row */}
                      <div className="grid grid-cols-3 gap-2 mb-6">
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center gap-1">
                          <Gauge size={14} className="text-cyan-500" />
                          <span className="text-[10px] font-bold">320 KM/H</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center gap-1">
                          <Zap size={14} className="text-purple-500" />
                          <span className="text-[10px] font-bold">610 HP</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center gap-1">
                          <ShieldCheck size={14} className="text-blue-500" />
                          <span className="text-[10px] font-bold">VERIFIED</span>
                        </div>
                      </div>

                      <RGBButton className="w-full py-3 text-[10px]">
                        View Details <ArrowUpRight size={14} />
                      </RGBButton>
                    </div>
                  </GlassCard>
                ))}
              </div>

              {/* View More Button */}
              <div className="flex justify-center mt-20">
                <button className="px-10 py-4 border border-white/10 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
                  See Full Inventory
                </button>
              </div>
            </section>

            {/* --- Footer --- */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}