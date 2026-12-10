import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from "react-icons/fa";
import { ExternalLink, Eye, X } from "lucide-react";
import green from '../assets/Greencart.png';
import Resume from '../assets/Resume.webp';
import youtube from '../assets/youtube.png';

const PROJECTS = [
    {
        id: 0,
        title: "AI Resume Builder",
        category: "GenAI",
        description: "An AI platform that analyzes resumes intelligently and generates tailored resumes based on skill gaps.",
        image: Resume,
        tags: ["React JS", "Express JS", "GitHub REST API", "Gemini AI", "Node JS", "MongoDB"],
        githubUrl: "https://github.com/abhishek941122/Ai-Resume-Builder",
    },
    {
        id: 1,
        title: "GreenCart",
        category: "Full Stack",
        description: "A grocery shopping website where customers can search for groceries, add items to their cart, and place orders. Sellers can use a dedicated dashboard to add products, view their catalog, and track customer orders.",
        tags: ["React.js", "Express.js", "Node.js", "MongoDB", "JWT", "Razorpay", "Cloudinary"],
        image: green,
        githubUrl: "https://github.com/abhishek941122/Green-Cart",
    },
    {
        id: 2,
        title: "YouTube Watch System",
        category: "Real-Time",
        description: "A web app for discovering and watching YouTube videos. Users can search by keyword, browse results, and play videos directly on a dedicated watch page.",
        tags: ["MERN", "Gemini AI", "Socket.io"],
        image: youtube,
        githubUrl: "https://github.com/abhishek941122/youtube-watch-system",
    }
];

const PROJECT_FILTERS = ["All", "GenAI", "Full Stack", "Real-Time"];

const ProjectSection = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeFilter);

    return (
        <section id="projects" className="py-20 bg-neo-white border-b-3 border-black">
            <div className="container mx-auto px-4">
                <h2 className="text-5xl md:text-7xl font-display font-black mb-10 text-center uppercase">
                    Projects
                </h2>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-14">
                    {PROJECT_FILTERS.map((filter) => {
                        const isSelected = activeFilter === filter;
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 font-bold border-3 border-black transition-all uppercase text-sm md:text-base ${
                                    isSelected
                                        ? 'bg-neo-main text-white shadow-none translate-x-[2px] translate-y-[2px]'
                                        : 'bg-white text-black shadow-neo hover:bg-neo-yellow'
                                }`}
                            >
                                {filter}
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="neo-card flex flex-col h-full hover:-translate-y-2 hover:shadow-neo-lg transition-all duration-300 bg-white"
                        >
                            <div className="h-48 border-b-3 border-black -mx-6 -mt-6 mb-6 overflow-hidden group relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <span className="absolute top-3 right-3 bg-neo-yellow border-2 border-black px-2 py-0.5 text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                    {project.category}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 uppercase">{project.title}</h3>
                            <p className="mb-6 font-medium flex-grow text-gray-700">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="text-xs font-bold border-2 border-black px-2 py-1 bg-neo-yellow shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4 mt-auto">
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-2 font-bold border-2 border-black hover:bg-white hover:text-black transition-colors"
                                >
                                    <FaGithub size={18} /> Code
                                </a>
                                {project.demoUrl ? (
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 bg-neo-main text-white py-2 font-bold border-2 border-black shadow-neo hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                                    >
                                        <ExternalLink size={18} /> Demo
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(project)}
                                        className="flex-1 flex items-center justify-center gap-2 bg-neo-accent text-black py-2 font-bold border-2 border-black shadow-neo hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                                    >
                                        <Eye size={18} /> Details
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white border-3 border-black shadow-neo-lg max-w-xl w-full p-6 relative"
                        >
                            <button
                                type="button"
                                aria-label="Close project details"
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-neo-yellow border-2 border-black hover:bg-neo-main hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="h-52 border-3 border-black overflow-hidden mb-5">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <span className="inline-block bg-neo-yellow border-2 border-black px-2 py-0.5 text-xs font-bold uppercase mb-2">
                                {selectedProject.category}
                            </span>
                            <h3 className="text-3xl font-display font-black uppercase mb-3">
                                {selectedProject.title}
                            </h3>
                            <p className="text-gray-700 font-medium mb-5 leading-relaxed">
                                {selectedProject.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedProject.tags.map((tag) => (
                                    <span key={tag} className="text-xs font-bold border-2 border-black px-2 py-1 bg-neo-bg">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={selectedProject.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 font-bold border-2 border-black hover:bg-neo-main transition-colors"
                                >
                                    <FaGithub size={18} /> View Source on GitHub
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default ProjectSection;
