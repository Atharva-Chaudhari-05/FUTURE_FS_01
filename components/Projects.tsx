"use client";

import React from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Airline Reservation & Management System",
    description: "Built Node.js/Express REST API for search, booking, and cancellation. Designed a normalised 8-table MySQL schema reducing data redundancy by ~35%. Seat-class pricing logic mirrors real-world models.",
    tags: ["Node.js", "Express", "MySQL", "HTML/CSS"],
    image: "/images/Airline.jpeg"
  },
  {
    title: "Food Inventory Management Web App",
    description: "Full-stack CRUD app tracking stock, expiry dates, and supplier data. Eliminated manual spreadsheet entry (~50% time saved). Presented at college hackathon with clear UI.",
    tags: ["Python", "Flask", "SQLite", "JavaScript"],
    image: "/images/food.jpeg"
  },
  {
    title: "Industry Fire Hazard Detection System",
    description: "IoT system using temperature & smoke sensors to detect fire conditions in real time and trigger alerts. Reduced false positives to near zero during lab testing.",
    tags: ["Blynk IoT", "Arduino", "C++", "Sensors"],
    image: "/images/Fire.jpeg"
  },
];

export default function Projects() {
  return (
    <section className="py-32 px-8 md:px-24 bg-transparent text-white relative overflow-hidden">
      
      {/* Technical Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-16"
        >
          Projects
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.2 } }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative h-[450px] rounded-3xl border border-white/10 hover:border-fuchsia-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-end hover:shadow-[0_0_30px_rgba(217,70,239,0.2)]"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              
              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative z-20 p-8 flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/20 bg-black/40 text-[10px] uppercase font-bold tracking-wider text-white/80 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2 tracking-tight leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
