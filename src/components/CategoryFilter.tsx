"use client";

import React from "react";
import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onSelectCategory 
}: CategoryFilterProps) => {
  
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {/* "All" button hamesha pehle hota hai */}
      <button
        onClick={() => onSelectCategory("All")}
        className={`relative px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
          selectedCategory === "All"
            ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            : "bg-white/5 text-gray-400 border-white/10 hover:border-white/30 hover:text-white"
        }`}
      >
        All Cars
      </button>

      {categories.map((cat) => {
        const isActive = selectedCategory === cat;
        
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`relative px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
              isActive
                ? "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                : "bg-white/5 text-gray-400 border-white/10 hover:border-cyan-500/50 hover:text-cyan-400"
            }`}
          >
            {/* Active Indicator Glow */}
            {isActive && (
              <motion.span
                layoutId="activeGlow"
                className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;