import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Layers, ArrowRight, Maximize, X } from 'lucide-react';

const projects = [
    {
        title: "E-Vote: Online Voting System(Completed)",
        description: "A completed full-stack project demonstrating core web development concepts.",
        tags: ["React", "Node.js", "MERN"],
        github: "https://github.com/Krishal555/E-Vote-online-voting-system-",
        external: "#",
        image: "./public/OVS.png"
    },
    {
        title: "BuildMate: Construction Management System(In Progress)",
        description: "Currently working on this project. Integrating advanced features and optimizations.",
        tags: ["React", "In Development"],
        github: "#",
        external: "#",
        image: "./public/CMS.avif"
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = React.useState(null);
    const [popupMessage, setPopupMessage] = React.useState('');

    const handleProjectClick = (e, project, actionType = 'default') => {
        if (e) e.preventDefault();

        if (project.title.includes('In Progress')) {
            setPopupMessage('Project in process');
            setTimeout(() => setPopupMessage(''), 3000);
        } else if (actionType === 'github' && project.github !== '#') {
            window.open(project.github, '_blank', 'noopener,noreferrer');
        } else {
            setSelectedProject(project);
        }
    };

    return (
        <section id="projects" className="py-24 bg-slate-950 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured <span className="gradient-text">Projects</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A collection of projects that I have worked on, ranging from web applications to AI experiments.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card overflow-hidden group hover:border-indigo-500/50 transition-all duration-300"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button
                                        onClick={(e) => handleProjectClick(e, project)}
                                        className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors"
                                        title="Expand Details"
                                    >
                                        <Maximize size={20} />
                                    </button>
                                    <a href={project.github} onClick={(e) => handleProjectClick(e, project, 'github')} className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">
                                        <Github size={20} />
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 cursor-pointer" onClick={(e) => handleProjectClick(e, project)}>
                                <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                                    <Layers size={14} />
                                    <span>Project</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="https://github.com/Krishal555" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                        See all projects on GitHub <ArrowRight size={16} />
                    </a>
                </div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-900 border border-white/10 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors z-10"
                            >
                                <X size={24} />
                            </button>

                            <div className="h-64 sm:h-80 w-full relative">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                            </div>

                            <div className="p-8">
                                <div className="flex items-center gap-2 text-indigo-400 text-sm font-bold uppercase tracking-wider mb-3">
                                    <Layers size={16} />
                                    <span>Project Details</span>
                                </div>

                                <h3 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h3>

                                <p className="text-slate-300 leading-relaxed mb-8 text-lg">
                                    {selectedProject.description}
                                    <br /><br />
                                    This project showcases the implementation of modern web technologies to solve real-world problems.
                                    It features a responsive design, secure authentication, and optimized performance.
                                </p>

                                <div className="mb-8">
                                    <h4 className="text-white font-bold mb-3">Technologies Used:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-full text-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <a href={selectedProject.github} className="flex-1 btn-primary flex items-center justify-center gap-2">
                                        <Github size={20} /> View Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {popupMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-indigo-600 text-white rounded-full shadow-lg font-medium flex items-center gap-2"
                    >
                        <Layers size={18} />
                        {popupMessage}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
