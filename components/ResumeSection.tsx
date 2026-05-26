"use client";

import React, { useState } from "react";
import { BookOpen, Briefcase, Code, Award, Download, FileText, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SKILL_DETAILS: Record<string, { color: string, project: string }> = {
  'MySQL / DBMS': { color: 'border-blue-500/50 text-blue-200 bg-blue-500/10', project: 'Airline Reservation System: Designed a normalized 8-table schema cutting lookup times by ~40%.' },
  'Python': { color: 'border-yellow-500/50 text-yellow-200 bg-yellow-500/10', project: 'Food Inventory Web App: Backend API & logic built using Python & Flask.' },
  'Node.js': { color: 'border-green-500/50 text-green-200 bg-green-500/10', project: 'Airline Reservation System: Built the high-performance REST API handling bookings.' },
  'Express': { color: 'border-gray-400/50 text-gray-200 bg-gray-400/10', project: 'Airline Reservation System: Core routing and middleware logic.' },
  'React.js / Next.js': { color: 'border-sky-500/50 text-sky-200 bg-sky-500/10', project: 'Personal Portfolio: Built this highly interactive, SEO-friendly portfolio using React and Next.js.' },
  'HTML / CSS / JS': { color: 'border-orange-500/50 text-orange-200 bg-orange-500/10', project: 'Food Inventory Web App: Built the responsive frontend UI from scratch.' },
  'C++': { color: 'border-indigo-500/50 text-indigo-200 bg-indigo-500/10', project: 'Industry Fire Hazard Detection: Core firmware logic and DSA problem-solving.' },
  'Blynk IoT': { color: 'border-emerald-500/50 text-emerald-200 bg-emerald-500/10', project: 'Industry Fire Hazard Detection: Real-time sensor dashboard & alerts.' },
  'Arduino': { color: 'border-cyan-500/50 text-cyan-200 bg-cyan-500/10', project: 'Industry Fire Hazard Detection: Hardware-software integration with temperature/smoke sensors.' }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ResumeSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section className="py-32 px-8 md:px-24 bg-transparent text-white relative overflow-hidden">
      
      {/* Technical Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[#050505] z-0 pointer-events-none" />

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={fadeUp} className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Details & Experience
          </h2>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/Certificate/Resume%20(1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            <Download className="w-4 h-4" /> Download Resume
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column (Education & Certs) */}
          <div className="flex flex-col gap-16">
            
            {/* Education */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="w-6 h-6 text-white/80" />
                <h2 className="text-3xl font-bold tracking-tight">Education</h2>
              </div>
              <div className="flex flex-col gap-8 relative border-l border-white/10 ml-3 pl-8">
                <motion.div whileHover={{ x: 10 }} className="relative group">
                  <div className="absolute w-3 h-3 bg-white rounded-full -left-[38px] top-1.5 ring-4 ring-[#050505] shadow-[0_0_10px_rgba(255,255,255,0.8)] group-hover:scale-150 group-hover:bg-cyan-400 transition-all duration-300" />
                  <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">B.Tech Computer Science Engineering</h3>
                  <p className="text-white/60">Narsee Monjee Institute of Management Studies (NMIMS), Shirpur &bull; 2026 (Expected)</p>
                  <p className="text-sm text-white/40 mt-1 font-mono">2nd Year | GPA: 8.05 / 10</p>
                  <div className="mt-3 p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-cyan-500/30 transition-colors">
                    <p className="text-sm font-semibold text-white/80 mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {['Theoretical CS', 'DBMS', 'OOP with Java', 'Web Programming', 'Computer Networks', 'DSA', 'IoT Design'].map(c => (
                        <span key={c} className="text-xs px-2 py-1 bg-white/10 rounded-md text-white/70 group-hover:bg-cyan-500/20 group-hover:text-cyan-200 transition-colors">{c}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 10 }} className="relative group">
                  <div className="absolute w-3 h-3 bg-white/40 rounded-full -left-[38px] top-1.5 ring-4 ring-[#050505] group-hover:scale-150 group-hover:bg-purple-400 transition-all duration-300" />
                  <h3 className="text-xl font-bold group-hover:text-purple-400 transition-colors">HSC (12th Grade)</h3>
                  <p className="text-white/60">Moreshwar High School, Rajur &bull; 2023</p>
                  <p className="text-sm text-white/40 mt-1 font-mono">State Board | 89%</p>
                </motion.div>
                <motion.div whileHover={{ x: 10 }} className="relative group">
                  <div className="absolute w-3 h-3 bg-white/40 rounded-full -left-[38px] top-1.5 ring-4 ring-[#050505] group-hover:scale-150 group-hover:bg-pink-400 transition-all duration-300" />
                  <h3 className="text-xl font-bold group-hover:text-pink-400 transition-colors">SSC (10th Grade)</h3>
                  <p className="text-white/60">Little Wonders English School &bull; 2021</p>
                  <p className="text-sm text-white/40 mt-1 font-mono">CBSE Board | 87.5%</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Certifications & Achievements */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-6 h-6 text-white/80" />
                <h2 className="text-3xl font-bold tracking-tight">Certifications & Achievements</h2>
              </div>
              <div className="space-y-4">
                <motion.div whileHover={{ x: 10 }} className="flex justify-between items-start border-b border-white/10 pb-4 group cursor-default">
                  <div>
                    <h3 className="font-bold text-white/90 group-hover:text-cyan-400 transition-colors">Yugantar 2.0 Inter-Institute Hackathon</h3>
                    <p className="text-sm text-white/60">Participation - SVKM&apos;s NMIMS</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/40 font-mono">Sep 2025</span>
                    <motion.a whileHover={{ scale: 1.2, rotate: 10 }} href="/Certificate/552_Yugantar%202.0%20Certificates%20Yugantar%202.0%20Certificate%20(1).pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors" title="View Certificate">
                      <FileText className="w-4 h-4" />
                    </motion.a>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 10 }} className="flex justify-between items-start border-b border-white/10 pb-4 group cursor-default">
                  <div>
                    <h3 className="font-bold text-white/90 group-hover:text-purple-400 transition-colors">YES!+ Youth Empowerment</h3>
                    <p className="text-sm text-white/60">Skills Program - Art of Living</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/40 font-mono">Feb 2026</span>
                    <motion.a whileHover={{ scale: 1.2, rotate: 10 }} href="/Certificate/E-Certificate_6929158%20(1).pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors" title="View Certificate">
                      <FileText className="w-4 h-4" />
                    </motion.a>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 10 }} className="flex justify-between items-start group cursor-default">
                  <div>
                    <h3 className="font-bold text-white/90 group-hover:text-pink-400 transition-colors">National Startup Day 2026</h3>
                    <p className="text-sm text-white/60">Idea Presentation (Expert Panel)</p>
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-white/40 font-mono">Jan 2026</span>
                    <motion.a whileHover={{ scale: 1.2, rotate: 10 }} href="/Certificate/Atharva%20Chaudhari%20(1).pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors" title="View Certificate">
                      <FileText className="w-4 h-4" />
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>

          {/* Right Column (Experience & Skills) */}
          <div className="flex flex-col gap-16">
            
            {/* Experience */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="w-6 h-6 text-white/80" />
                <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
              </div>
              
              <div className="flex flex-col gap-6">
                <motion.div 
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl hover:shadow-[0_0_40px_rgba(74,222,128,0.15)] hover:border-green-500/30"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Cyber Security Job Simulation</h3>
                    <motion.a whileHover={{ scale: 1.2, rotate: 10 }} href="/Certificate/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6a0deaad45c14b6e472ba431_1779298231823_completion_certificate%20(1).pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" title="View Certificate">
                      <FileText className="w-4 h-4 text-green-400" />
                    </motion.a>
                  </div>
                  <p className="text-white/60 mb-4 font-mono text-sm">Deloitte (via Forage) &bull; May 2026</p>
                  <ul className="list-disc list-outside ml-4 text-white/80 space-y-2 text-sm leading-relaxed marker:text-green-500/50">
                    <li>Completed practical cybersecurity tasks covering threat analysis, security frameworks, and incident-response workflows.</li>
                    <li>Certificate of Completion issued by Forage; verification code: <code className="bg-black/30 px-1 rounded text-green-300">qqBdRLBMi9PMHgafo</code>.</li>
                  </ul>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors shadow-xl hover:shadow-[0_0_40px_rgba(96,165,250,0.15)] hover:border-blue-500/30"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Website Development Intern</h3>
                    <motion.a whileHover={{ scale: 1.2, rotate: 10 }} href="/Certificate/ATHARVA%20CHAUDHARI%20Offer%20Letter.pdf" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" title="View Offer Letter">
                      <FileText className="w-4 h-4 text-blue-400" />
                    </motion.a>
                  </div>
                  <p className="text-white/60 mb-4 font-mono text-sm">Future Interns</p>
                  <ul className="list-disc list-outside ml-4 text-white/80 space-y-2 text-sm leading-relaxed marker:text-blue-500/50">
                    <li>Gained practical experience in modern website development methodologies and real-world project contribution.</li>
                    <li>Collaborated in agile environments to push production-ready code.</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <Code className="w-6 h-6 text-white/80" />
                <h2 className="text-3xl font-bold tracking-tight">Technical Skills</h2>
              </div>
              <p className="text-sm text-white/50 mb-6 italic">Click on a skill to see where I&apos;ve applied it.</p>
              
              <div className="flex flex-wrap gap-3">
                {Object.keys(SKILL_DETAILS).map(skill => {
                  const isSelected = selectedSkill === skill;
                  const activeClass = isSelected ? SKILL_DETAILS[skill].color : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10';
                  
                  return (
                    <motion.button 
                      key={skill} 
                      onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 border rounded-full text-sm font-medium transition-colors duration-300 shadow-sm ${activeClass} ${isSelected ? 'shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]'}`}
                    >
                      {skill}
                    </motion.button>
                  );
                })}
              </div>

              {/* Skill Info Box Animation */}
              <AnimatePresence mode="wait">
                {selectedSkill && (
                  <motion.div
                    key={selectedSkill}
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`p-4 rounded-2xl border bg-black/50 backdrop-blur-md flex items-start gap-3 ${SKILL_DETAILS[selectedSkill].color.replace('bg-', 'border-').split(' ')[0]}`}>
                      <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-sm mb-1">{selectedSkill}</h4>
                        <p className="text-sm text-white/80 leading-relaxed">{SKILL_DETAILS[selectedSkill].project}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}
