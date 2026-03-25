"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User, Home, Car, Info, MessageSquare, Phone } from "lucide-react";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const HamburgerMenu = ({ isOpen, onClose }: MenuProps) => {
  const pathname = usePathname();

  const menuLinks = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Inventory", path: "/#inventory", icon: <Car size={20} /> },
    { name: "About", path: "/about", icon: <Info size={20} /> },
    { name: "Reviews", path: "/reviews", icon: <MessageSquare size={20} /> },
    { name: "Contact", path: "/contact", icon: <Phone size={20} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* --- Background Blur Overlay --- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[80] md:hidden"
          />

          {/* --- Side Drawer Menu --- */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-[80%] max-w-sm h-screen bg-black/90 border-l border-white/10 backdrop-blur-2xl z-[90] md:hidden p-8 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col h-full">
              {/* Logo / Header in Menu */}
              <div className="mb-12">
                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white">
                  ARM <span className="text-cyan-400">Menu</span>
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 mt-2 rounded-full" />
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-4">
                {menuLinks.map((link, idx) => {
                  const isActive = pathname === link.path;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Link
                        href={link.path}
                        onClick={onClose}
                        className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all border ${
                          isActive 
                            ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]" 
                            : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {link.icon}
                        <span className="font-bold uppercase tracking-widest text-sm">{link.name}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom Actions */}
              <div className="mt-auto pt-8 border-t border-white/5 space-y-4">
                <Link 
                  href="/cart" 
                  onClick={onClose}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-2xl text-gray-300 hover:text-white group"
                >
                  <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest">
                    <ShoppingCart size={18} /> My Garage
                  </div>
                  <span className="bg-cyan-500 text-black text-[10px] font-black px-2 py-1 rounded-md">0</span>
                </Link>

                <Link 
                  href="/admin" 
                  onClick={onClose}
                  className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-white/5 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] text-center justify-center hover:opacity-80 transition-opacity"
                >
                  <User size={16} /> Admin Login
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HamburgerMenu;