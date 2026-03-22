import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const experiences = [
    {
        role: "Undergraduate Student",
        company: "Herald College Kathmandu / University of Wolverhampton",
        period: "Present",
        description: "Pursuing a degree in Computer Science (or related field). Focusing on Full Stack Development."
    },
    {
        role: "High School",
        company: "Pushpasadan Secondary School", // Placeholder since not provided
        period: "Past",
        description: "Completed secondary education."
    }
];

const Experience = () => {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">My <span className="gradient-text">Education</span></h2>
                </motion.div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative pl-8 border-l border-white/10 pb-8 last:pb-0"
                        >
                            {/* Dot */}
                            <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-indigo-500 rounded-full"></div>

                            <div className="glass-card p-8 group hover:border-indigo-500/30 transition-all duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                                            <GraduationCap size={20} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white uppercase tracking-tight">{exp.role}</h3>
                                            <p className="text-indigo-400 font-medium">{exp.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <Calendar size={16} />
                                        <span>{exp.period}</span>
                                    </div>
                                </div>
                                <p className="text-slate-400 leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
