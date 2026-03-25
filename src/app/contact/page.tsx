"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  // FIXED: Comma added and naming corrected
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    message: "" 
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Yahan API call ka logic aayega
    setTimeout(() => {
      alert("Message Sent! Rimsha Luxurious team jald hi aap se raabta karegi.");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <main className="min-h-screen pt-32 pb-12 px-4 bg-black text-white relative overflow-hidden">
      {/* Luxurious Pink & Purple Glow Decorations */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-500/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 via-white to-purple-500 bg-clip-text text-transparent italic uppercase tracking-tighter"
          >
            Get In <span className="text-pink-500">Touch</span>
          </motion.h1>
          <p className="text-gray-500 uppercase tracking-[0.3em] text-xs font-bold">
            Rimsha Luxurious Showroom | Elite Concierge
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* --- Contact Info Cards --- */}
          <div className="space-y-6">
            {[
              { icon: <Phone className="text-pink-400" />, title: "Call Us", detail: "+92 300 1234567" },
              { icon: <Mail className="text-purple-400" />, title: "Email", detail: "info@rimshaluxurious.com" },
              { icon: <MapPin className="text-pink-400" />, title: "Location", detail: "Gulberg III, Lahore, Pakistan" },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ x: 10, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-5 group hover:border-pink-500/40 transition-all duration-500"
              >
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 group-hover:scale-110 group-hover:border-pink-500/20 transition-all">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">{item.title}</p>
                  <p className="text-lg font-bold italic">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* --- Contact Form --- */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl relative overflow-hidden"
          >
            {/* Inner Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-500/5 blur-[80px]"></div>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black text-gray-500 ml-2 tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.08] transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-black text-gray-500 ml-2 tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.08] transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-black text-gray-500 ml-2 tracking-widest">Your Message</label>
                <textarea 
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.08] transition-all resize-none"
                  placeholder="Tell us about your dream car..."
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 bg-pink-600 hover:bg-pink-500 text-white shadow-[0_10px_30px_rgba(236,72,153,0.3)] transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : <>Send Inquiry <Send size={18} /></>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}