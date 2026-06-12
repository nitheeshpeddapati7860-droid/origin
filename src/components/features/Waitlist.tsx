"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In a real app, send to backend
    }
  };

  return (
    <div className="bg-[#1a237e]/10 border border-[#b5a642]/20 p-8 max-w-xl mx-auto rounded-none text-center">
      <h3 className="text-2xl font-[family-name:var(--font-space-grotesk)] text-[#fffff0] mb-2 uppercase tracking-widest">
        VIP Collectors Club
      </h3>
      <p className="text-[#f4f1ea]/70 mb-6 text-sm">
        Early access. Private drops. The Archive updates.
      </p>

      {submitted ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#b5a642] tracking-widest uppercase text-sm font-semibold"
        >
          You are on the list.
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 bg-transparent border-b border-[#f4f1ea]/30 px-0 py-2 text-[#fffff0] placeholder:text-[#f4f1ea]/40 focus:outline-none focus:border-[#b5a642] transition-colors rounded-none"
            required
          />
          <button
            type="submit"
            className="bg-[#fffff0] text-[#121212] px-8 py-2 uppercase tracking-wider text-sm font-semibold hover:bg-[#b5a642] transition-colors"
          >
            Join
          </button>
        </form>
      )}
    </div>
  );
}
