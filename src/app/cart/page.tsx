"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
// import { useCart } from "@/hooks/useCart"; // Aapka custom hook

export default function CartPage() {
  // Mock Data (Jab tak aapka hook connect nahi hota)
  const cartItems = [
    { id: 1, name: "Lamborghini Huracan", price: 250000, image: "/cars/lambo.jpg", quantity: 1 },
    { id: 2, name: "Tesla Model S", price: 95000, image: "/cars/tesla.jpg", quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen pt-28 pb-12 px-4 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center gap-4 mb-10">
          <ShoppingBag className="text-cyan-400" size={32} />
          <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter">
            Your <span className="text-cyan-400">Garage</span>
          </h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* --- Cart Items List --- */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="group relative flex flex-col md:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-cyan-500/30 transition-all"
                  >
                    {/* Car Image */}
                    <div className="w-full md:w-40 h-28 rounded-2xl overflow-hidden bg-gray-900">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>

                    {/* Details */}
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                      <p className="text-cyan-400 font-mono font-bold text-lg">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 bg-black/40 rounded-xl p-2 border border-white/5">
                      <button className="p-1 hover:text-cyan-400 transition-colors"><Minus size={18} /></button>
                      <span className="font-bold w-6 text-center">{item.quantity}</span>
                      <button className="p-1 hover:text-cyan-400 transition-colors"><Plus size={18} /></button>
                    </div>

                    {/* Remove Button */}
                    <button className="p-3 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* --- Order Summary (Sticky) --- */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 p-8 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent border border-white/10 backdrop-blur-2xl">
                <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-400 font-medium">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-400 font-medium">
                    <span>Booking Fee</span>
                    <span className="text-emerald-400">FREE</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between">
                    <span className="text-xl font-bold">Total</span>
                    <span className="text-2xl font-black text-cyan-400 shadow-cyan-500/50 drop-shadow-md">
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-2xl bg-white text-black font-black text-lg hover:bg-cyan-400 hover:text-white hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all flex items-center justify-center gap-2 group">
                  Proceed to Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-[10px] text-gray-500 text-center mt-6 uppercase font-bold tracking-widest">
                  Secure Encryption Enabled 🛡️
                </p>
              </div>
            </div>

          </div>
        ) : (
          /* Empty Cart State */
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20 bg-white/5 rounded-[3rem] border border-dashed border-white/10"
          >
            <div className="inline-flex p-6 rounded-full bg-white/5 mb-6">
              <ShoppingBag size={48} className="text-gray-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Aapka garage khali hai!</h2>
            <p className="text-gray-500 mb-8">Lagta hai abhi tak koi dream car pasand nahi aayi.</p>
            <Link href="/" className="px-8 py-4 bg-cyan-500 rounded-xl font-bold hover:bg-cyan-400 transition-all inline-block">
              Start Browsing
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  );
}