"use client";

import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black">
      {/* Outer Rotating Ring */}
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-t-2 border-b-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
        />

        {/* Inner Counter-Rotating Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute w-16 h-16 rounded-full border-l-2 border-r-2 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
        />

        {/* Center Glowing Dot */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute w-4 h-4 bg-white rounded-full shadow-[0_0_15px_#fff]"
        />
      </div>

      {/* Loading Text with Shimmer Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-10 text-center"
      >
        <h2 className="text-xl font-black italic uppercase tracking-[0.3em] text-white">
          ARM <span className="text-cyan-400">Motors</span>
        </h2>
        <div className="flex items-center justify-center gap-1 mt-2">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            Igniting Engines
          </p>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-cyan-400"
          >
            ...
          </motion.span>
        </div>
      </motion.div>

      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 blur-[100px] -z-10 rounded-full" />
    </div>
  );
};

export default Loader;