"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, MapPin } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an email notification system
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section className="py-32 px-8 md:px-24 bg-transparent text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Let&apos;s Connect</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I&apos;ll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">Contact Details</h3>
              
              <div className="flex flex-col gap-6">
                <motion.a 
                  whileHover={{ x: 10, color: '#22d3ee' }} // cyan-400
                  href="mailto:atharva.charu.16@gmail.com"
                  className="flex items-center gap-4 text-white/80 transition-colors group"
                >
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-cyan-500/20 transition-colors">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40 mb-1">Email</p>
                    <p className="font-medium text-lg">atharva.charu.16@gmail.com</p>
                  </div>
                </motion.a>

                <motion.a 
                  whileHover={{ x: 10, color: '#f472b6' }} // pink-400
                  href="tel:+918999399117"
                  className="flex items-center gap-4 text-white/80 transition-colors group"
                >
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-pink-500/20 transition-colors">
                    <Phone className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40 mb-1">Phone</p>
                    <p className="font-medium text-lg">+91 89993 99117</p>
                  </div>
                </motion.a>

                <div className="flex items-center gap-4 text-white/80 group">
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition-colors">
                    <MapPin className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40 mb-1">Location</p>
                    <p className="font-medium text-lg">Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col gap-6 relative">
              
              {/* Success Overlay */}
              {isSuccess && (
                <div className="absolute inset-0 bg-green-500/10 backdrop-blur-sm rounded-3xl z-10 flex flex-col items-center justify-center border border-green-500/50">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="p-4 bg-green-500 rounded-full mb-4">
                    <Send className="w-8 h-8 text-black" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-green-400">Message Sent!</h3>
                  <p className="text-white/80 mt-2">I will get back to you shortly.</p>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-white/60 ml-1">Name</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formState.name}
                  onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-white/60 ml-1">Email</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formState.email}
                  onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm text-white/60 ml-1">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-white text-black font-bold rounded-xl mt-2 hover:bg-white/90 transition-colors flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>Send Message <Send className="w-4 h-4" /></>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
