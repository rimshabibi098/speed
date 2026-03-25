"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // ERROR-PROOF ICON FETCHING
  const getIcon = (name: string) => {
    // @ts-ignore
    return LucideIcons[name] || LucideIcons[`${name}Icon`] || LucideIcons.Share2;
  };

  const Facebook = getIcon("Facebook");
  const Instagram = getIcon("Instagram");
  const Twitter = getIcon("Twitter");
  const Youtube = getIcon("Youtube");
  const MapPin = getIcon("MapPin");
  const Phone = getIcon("Phone");
  const Mail = getIcon("Mail");
  const Send = getIcon("Send");

  const socials = [
    { Icon: Facebook, href: "#", color: "hover:text-blue-500" },
    { Icon: Instagram, href: "#", color: "hover:text-pink-500" },
    { Icon: Twitter, href: "#", color: "hover:text-sky-400" },
    { Icon: Youtube, href: "#", color: "hover:text-red-500" },
  ];

  return (
    <footer className="relative bg-black border-t border-white/5 pt-28 pb-12 px-6 overflow-hidden">
      {/* --- Luxurious Background Glows --- */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-pink-600/5 blur-[150px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* 1. Brand Identity */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-700 rounded-2xl flex items-center justify-center font-black text-white shadow-[0_0_25px_rgba(236,72,153,0.3)] group-hover:rotate-12 transition-transform duration-500">
                R
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter uppercase italic leading-none">
                  Rimsha <span className="text-pink-500">Luxurious</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-600">
                  Elite Showroom
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Experience the pinnacle of automotive excellence. Rimsha Luxurious Showroom offers a curated collection of the world's most <span className="text-white font-bold">Exotic & Premium</span> vehicles.
            </p>
            <div className="flex gap-4">
              {socials.map(({ Icon, href, color }, i) => (
                <motion.a 
                  key={i} 
                  href={href}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${color} hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300`}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* 2. Navigation */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[11px]">Discover</h4>
            <ul className="space-y-5">
              {["Our Inventory", "Exotic Luxury", "Vintage Collection", "Showroom Tour", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-500 hover:text-pink-500 text-sm transition-all flex items-center gap-3 group">
                    <span className="w-0 h-[1px] bg-pink-500 group-hover:w-5 transition-all duration-300" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 3. Global Presence */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[11px]">Headquarters</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-5 group">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-black transition-all duration-500">
                  <MapPin size={18} />
                </div>
                <span className="text-gray-400 text-sm leading-relaxed">Luxury Heights, Gulberg III, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-5 group">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-black transition-all duration-500">
                  <Phone size={18} />
                </div>
                <span className="text-gray-400 text-sm font-bold tracking-widest">+92 300 1234567</span>
              </li>
            </ul>
          </motion.div>

          {/* 4. Newsletter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[11px]">VIP Newsletter</h4>
            <p className="text-gray-500 text-sm mb-8">Subscribe to receive exclusive offers and first looks at our new arrivals.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.08] transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-pink-600 rounded-xl text-white font-black text-[10px] uppercase tracking-tighter hover:bg-pink-500 transition-all flex items-center gap-2 shadow-lg shadow-pink-600/20">
                Join <Send size={14} />
              </button>
            </form>
          </motion.div>

        </div>

        {/* --- Bottom Footer Bar --- */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">
            © {currentYear} Rimsha Luxurious. Redefining Automotive Elegance.
          </p>
          
          <div className="flex items-center gap-10">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="px-8 py-3 bg-white/5 rounded-full border border-white/10 text-[10px] text-gray-500 uppercase font-black tracking-[0.3em]"
            >
              Developed by <span className="text-pink-500 underline underline-offset-4 decoration-pink-500/30">Ayyan</span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;