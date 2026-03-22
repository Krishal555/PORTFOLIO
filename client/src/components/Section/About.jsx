import React from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck, Zap, Globe } from 'lucide-react';

const About = () => {
    const stats = [
        { label: 'Experience', value: 'Fresher' },
        { label: 'Projects', value: '2' },
        { label: 'Status', value: 'Student' },
    ];

    return (
        <section id="about" className="py-24 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
                            <img
                                src="/myself.jpg"
                                alt="Profile"
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </div>
                        {/* XP Badge */}
                        <div className="absolute -bottom-6 -right-6 glass-card p-6 border-indigo-500/30">
                            <span className="block text-xl font-bold text-white">Student</span>
                            <span className="text-slate-400 text-sm">Undergraduate</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">About <span className="gradient-text">Me</span></h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            I am Krishal Maharjan, an undergraduate student at Herald College Kathmandu, University of Wolverhampton.
                            Based in Kathmandu, Nepal, I am passionate about building web applications and am currently working on
                            improving my skills in the MERN stack.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            <div className="flex gap-4">
                                <div className="text-indigo-400"><ShieldCheck size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold">Reliable</h4>
                                    <p className="text-sm text-slate-500">I deliver high-quality code that follows best practices.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-purple-400"><Zap size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold">Fast</h4>
                                    <p className="text-sm text-slate-500">Optimized performance and lightning-fast user experiences.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-12">
                            {stats.map((stat, i) => (
                                <div key={i}>
                                    <span className="block text-2xl font-bold text-white mb-1">{stat.value}</span>
                                    <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
