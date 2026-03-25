"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle, User } from "lucide-react";

// Updated Mock Data for Rimsha Luxurious
const REVIEWS = [
  {
    id: 1,
    name: "Zubair Ahmed",
    car: "Audi A6",
    rating: 5,
    comment: "Rimsha Luxurious se gaadi khareedna mera sabse behtreen faisla tha. Paperwork ekdum smooth tha aur staff boht professional hai.",
    date: "2 March, 2026"
  },
  {
    id: 2,
    name: "Hamza Khan",
    car: "Range Rover Vogue",
    rating: 5,
    comment: "Premium collection! Lahore mein itni saaf aur high-end cars kahin aur nahi milin. Highly recommended for luxury lovers.",
    date: "15 Feb, 2026"
  },
  {
    id: 3,
    name: "Sara Malik",
    car: "Tesla Model 3",
    rating: 4,
    comment: "Delivery mein thoda waqt laga lekin car ki condition brand new thi. Transparency 100% hai.",
    date: "10 Jan, 2026"
  },
];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4 bg-black text-white relative overflow-hidden">
      {/* Luxurious Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-pink-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-[10px] font-black mb-6 uppercase tracking-[0.4em]"
          >
            Elite Testimonials
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 italic uppercase tracking-tighter">
            What Our <span className="text-pink-500">Elite Clients</span> Say
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto uppercase tracking-widest text-[10px] font-bold">
            Redefining automotive excellence through customer trust and transparency.
          </p>
        </div>

        {/* --- Review Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl hover:border-pink-500/40 transition-all group overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-500/5 blur-[80px] group-hover:bg-pink-500/10 transition-all duration-700" />
              
              <Quote className="absolute top-8 right-10 text-white/[0.03] group-hover:text-pink-500/10 transition-colors" size={80} />
              
              <div className="flex gap-1.5 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < review.rating ? "#ec4899" : "transparent"} 
                    className={i < review.rating ? "text-pink-500" : "text-gray-700"} 
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-10 italic text-lg relative z-10">
                "{review.comment}"
              </p>

              <div className="flex items-center gap-5 border-t border-white/5 pt-8 relative z-10">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <User size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="font-black italic uppercase tracking-tight flex items-center gap-2 text-white">
                    {review.name} 
                    {/* FIXED: Title prop moved from Icon to span */}
                    <span title="Verified Buyer">
                        <CheckCircle size={14} className="text-pink-500" />
                    </span>
                  </h4>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-0.5">
                    Purchased: <span className="text-pink-500/80">{review.car}</span>
                  </p>
                </div>
              </div>
              
              <div className="absolute bottom-8 right-10 text-[9px] text-gray-600 uppercase font-black tracking-[0.2em]">
                {review.date}
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Call to Action --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center p-16 rounded-[4rem] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 relative overflow-hidden"
        >
          {/* Decorative side glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/5 blur-[100px]" />
          
          <h3 className="text-3xl font-black mb-4 italic uppercase">Hamari Service se Mutmain hain?</h3>
          <p className="text-gray-500 mb-10 uppercase tracking-widest text-xs font-bold">Share your masterpiece experience with the world.</p>
          <a 
            href="/feedback" 
            className="inline-block px-12 py-5 rounded-2xl bg-pink-600 text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-pink-500 transition-all shadow-[0_10px_40px_rgba(236,72,153,0.3)] active:scale-95"
          >
            Write a Review
          </a>
        </motion.div>
      </div>
    </main>
  );
}