"use client";

import React from "react";
import { motion } from "framer-motion";
import { Fuel, Gauge, Settings2, ArrowUpRight, ShoppingCart } from "lucide-react";
import Link from "next/link";

interface CarProps {
  id: string;
  name: string;
  model: string;
  price: number;
  image: string;
  category: string;
  speed: string;
  engine: string;
}

const CarCard = ({ id, name, model, price, image, category, speed, engine }: CarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative bg-white/5 border border-white/10 backdrop-blur-md rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-cyan-500/40 hover:shadow-[0_20px_50px_rgba(6,182,212,0.15)]"
    >
      {/* --- Badge (Category) --- */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-black uppercase tracking-widest text-cyan-400 backdrop-blur-md">
          {category}
        </span>
      </div>

      {/* --- Car Image --- */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-900">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      {/* --- Content --- */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase italic">
              {name}
            </h3>
            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">{model}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">Price</p>
            <p className="text-xl font-black text-white">${price.toLocaleString()}</p>
          </div>
        </div>

        {/* --- Specs Grid --- */}
        <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5 mb-6">
          <div className="flex flex-col items-center gap-1">
            <Gauge size={16} className="text-cyan-500" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{speed}</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-white/5">
            {/* FIX: Transmission ki jagah Settings2 icon use kiya hai */}
            <Settings2 size={16} className="text-purple-500" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Auto</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Fuel size={16} className="text-pink-500" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{engine}</span>
          </div>
        </div>

        {/* --- Buttons --- */}
        <div className="flex gap-3">
          <Link 
            href={`/cars/${id}`}
            className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all"
          >
            Details <ArrowUpRight size={14} />
          </Link>
          <button className="p-3 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Bottom RGB Glow Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export default CarCard;