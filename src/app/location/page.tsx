"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Navigation, PhoneIncoming } from "lucide-react";

export default function LocationPage() {
  const businessHours = [
    { day: "Monday - Friday", time: "09:00 AM - 09:00 PM" },
    { day: "Saturday", time: "10:00 AM - 07:00 PM" },
    { day: "Sunday", time: "Closed (Appointment Only)" },
  ];

  return (
    <main className="min-h-screen pt-28 pb-12 px-4 bg-black text-white selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header Section --- */}
        <div className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-4 tracking-tighter"
          >
            Visit Our <span className="text-cyan-400">Showroom</span>
          </motion.h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Experience luxury in person. Hamara showroom Lahore ke bilkul qalb (heart) mein waqay hai.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* --- Left Column: Details & Hours --- */}
          <div className="lg:col-span-1 space-y-6">
            {/* Address Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-cyan-500/20 rounded-lg">
                  <MapPin className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-xl font-bold">Main Address</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Plot #42, Main Boulevard, Gulberg III,<br />
                Lahore, Punjab, Pakistan.
              </p>
              <button className="mt-6 flex items-center gap-2 text-cyan-400 font-semibold hover:gap-4 transition-all">
                Get Directions <Navigation size={18} />
              </button>
            </motion.div>

            {/* Business Hours Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Clock className="text-purple-400" size={24} />
                </div>
                <h3 className="text-xl font-bold">Business Hours</h3>
              </div>
              <div className="space-y-4">
                {businessHours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-gray-400 text-sm">{item.day}</span>
                    <span className="text-white text-sm font-medium">{item.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Contact Link */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 text-center">
              <p className="text-sm text-gray-300 mb-2">Raaste mein bhatak gaye?</p>
              <a href="tel:+923001234567" className="text-2xl font-bold flex items-center justify-center gap-2 hover:text-cyan-400 transition-colors">
                <PhoneIncoming /> Call Us Now
              </a>
            </div>
          </div>

          {/* --- Right Column: Interactive Map --- */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 relative h-[500px] lg:h-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl group"
          >
            {/* Overlay for Glass Effect on Map Edge */}
            <div className="absolute inset-0 pointer-events-none border-[12px] border-black/20 z-10 rounded-3xl" />
            
            {/* Google Map Embed (Lahore Location Example) */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54415.54516628292!2d74.3168624!3d31.5203696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc202c601b518b20d!2sGulberg%2C%20Lahore!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)" }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[20%] opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            />
            
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl z-20">
               <p className="text-xs text-cyan-400 uppercase font-bold mb-1">Live Location Status</p>
               <p className="text-white text-sm">📍 Showroom is currently open for visitors.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}