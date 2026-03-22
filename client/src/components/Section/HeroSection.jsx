import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Terminal, Cpu } from 'lucide-react';

const HeroSection = () => {
  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg pt-20">
      {/* Background Shapes */}
      <div className="absolute top-20 left-[10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-slow-pulse"></div>
      <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-slow-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-sm font-medium mb-6 inline-block">
            Available for New Projects
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Hi, I'm <br />
            <span className="gradient-text">Krishal Maharjan</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
            Undergraduate student at Herald College Kathmandu, University of Wolverhampton.
            <br />
            Based in Kathmandu, Nepal.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="btn-primary flex items-center gap-2 group">
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </a>
            <a href="#contact" className="px-6 py-3 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-all duration-300">
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Tech Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 opacity-50"
        >
          <div className="flex items-center justify-center gap-2 text-slate-300">
            <Code size={20} /> <span>MERN Stack</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300">
            <Terminal size={20} /> <span>Scalable APIs</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300">
            <Cpu size={20} /> <span>Microservices</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300">
            <span className="font-bold">Tailwind</span> <span>Design</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
