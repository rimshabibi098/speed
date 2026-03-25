"use client";

import React from "react"; // Sahi import
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

// Helper function to merge tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  // Pink ko default luxurious color rakhte hain
  glowColor?: "cyan" | "purple" | "pink" | "none";
}

const GlassCard = ({ 
  children, 
  className, 
  hoverEffect = true, 
  glowColor = "pink" // Default 'pink' kar diya Rimsha theme ke liye
}: GlassCardProps) => {
  
  const glowStyles = {
    cyan: "hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.2)]",
    purple: "hover:border-purple-500/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]",
    pink: "hover:border-pink-500/50 hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]",
    none: "hover:border-white/20"
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -8, scale: 1.02 } : {}}
      transition={{ duration: 0.4, ease: "circOut" }}
      className={cn(
        // Base Glassmorphism Styles
        "relative overflow-hidden rounded-[2.5rem]",
        "bg-white/[0.03] backdrop-blur-2xl", // Zyada blur = zyada premium
        "border border-white/10",
        "transition-all duration-500",
        glowColor !== "none" ? glowStyles[glowColor] : "hover:bg-white/[0.05]",
        className
      )}
    >
      {/* Luxurious Inner Glow (Top Left) */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-pink-500/10 blur-[80px] pointer-events-none group-hover:bg-pink-500/20 transition-all duration-700" />
      
      {/* Subtle Inner Highlight (Top Edge) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 p-1"> {/* Halki si padding for safety */}
        {children}
      </div>

      {/* Animated Bottom Border Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default GlassCard;