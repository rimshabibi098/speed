"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquare, CheckCircle2 } from "lucide-react";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Yahan Backend API call jayegi: /api/feedback
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center p-12 rounded-3xl bg-white/5 border border-cyan-500/30 backdrop-blur-xl"
        >
          <CheckCircle2 className="w-20 h-20 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-2">Shukriya!</h2>
          <p className="text-gray-400">Aapka feedback hamare liye boht qimti hai.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="mt-8 text-cyan-400 hover:underline"
          >
            Submit another feedback
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-12 px-4 bg-black relative overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight"
          >
            Share Your <span className="text-cyan-400 text-glow">Experience</span>
          </motion.h1>
          <p className="text-gray-400 italic">"Al-Rehman Motors" ki service aapko kaisi lagi?</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 backdrop-blur-2xl p-8 md:p-12 rounded-[2rem] shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* --- Star Rating --- */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Rate Our Service</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="transition-all duration-200 transform hover:scale-125"
                  >
                    <Star 
                      size={40} 
                      fill={(hover || rating) >= star ? "#22d3ee" : "transparent"} 
                      className={(hover || rating) >= star ? "text-cyan-400 drop-shadow-[0_0_8px_#22d3ee]" : "text-gray-600"}
                    />
                  </button>
                ))}
              </div>
              <p className="text-cyan-400 font-medium h-6">
                {rating === 5 ? "Excellent! 🔥" : rating === 4 ? "Great! 😎" : rating === 3 ? "Good 🙂" : rating > 0 ? "We will improve! 👍" : ""}
              </p>
            </div>

            {/* --- Inputs --- */}
            <div className="space-y-6">
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b-2 border-white/10 py-3 px-2 text-white focus:outline-none focus:border-cyan-500 transition-colors peer"
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-500 transition-all duration-300 peer-focus:w-full" />
              </div>

              <div className="relative group">
                <textarea 
                  rows={4}
                  required
                  placeholder="Write your review here..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={rating === 0}
              className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              Submit Feedback <MessageSquare size={20} />
            </button>
          </form>
        </motion.div>
      </div>

      <style jsx>{`
        .text-glow {
          text-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
        }
      `}</style>
    </main>
  );
}