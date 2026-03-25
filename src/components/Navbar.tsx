"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, User, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inventory", href: "/cars" },
    { name: "Exotic", href: "/exotic" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        isScrolled 
          ? "py-4 bg-black/60 backdrop-blur-xl border-b border-white/5" 
          : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* --- Logo Section --- */}
        <Link href="/" className="group flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-700 rounded-xl flex items-center justify-center font-black text-white shadow-[0_0_20px_rgba(236,72,153,0.3)] group-hover:shadow-pink-500/50 transition-all"
          >
            R
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter uppercase italic leading-none">
              Rimsha <span className="text-pink-500">Luxurious</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-500 group-hover:text-white transition-colors">
              Elite Showroom
            </span>
          </div>
        </Link>

        {/* --- Desktop Links --- */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-pink-500 transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-pink-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* --- Actions --- */}
        <div className="flex items-center gap-4">
          {/* User Icon */}
          <Link href="/login" className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-pink-500 hover:text-black transition-all">
            <User size={18} />
          </Link>

          {/* Cart with Glow */}
          <Link href="/cart" className="relative w-12 h-12 flex items-center justify-center bg-white text-black rounded-2xl hover:bg-pink-500 transition-all group overflow-hidden shadow-lg shadow-white/5">
            <ShoppingCart size={20} className="relative z-10" />
            <motion.div 
              className="absolute inset-0 bg-pink-400 opacity-0 group-hover:opacity-100 transition-opacity"
              whileHover={{ scale: 1.5 }}
            />
            {/* Cart Badge */}
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-black">
              0
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Overlay --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 top-[88px] bg-black/95 backdrop-blur-2xl z-50 lg:hidden px-8 py-12"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl font-black uppercase tracking-tighter hover:text-pink-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-white/10" />
              <Link 
                href="/login" 
                className="text-xl font-bold text-pink-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;