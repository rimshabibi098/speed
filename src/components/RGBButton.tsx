"use client";

import React from "react";
import { motion } from "framer-motion";

interface RGBButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const RGBButton = ({ children, className = "", onClick }: RGBButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative group px-8 py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl overflow-hidden transition-all duration-500 shadow-xl hover:shadow-pink-500/20 ${className}`}
    >
      {/* --- Animated Background Layer --- */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* --- Text Layer --- */}
      <span className="relative z-10 group-hover:text-white transition-colors duration-500 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* --- Border Glow Effect --- */}
      <div className="absolute -inset-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm -z-10 transition-opacity duration-500" />
    </motion.button>
  );
};

export default RGBButton;