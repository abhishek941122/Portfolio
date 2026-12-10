
import { motion } from 'framer-motion';
import { FaGithub } from "react-icons/fa";
import { ExternalLink, Play } from "lucide-react";
import green from '../assets/Greencart.png'
import Resume from '../assets/Resume.webp'
import youtube from '../assets/youtube.png'


const ProjectSection = () => {
    const projects = [
        {
            id: 0,
            title: "AI Resume Builder",
            description: "An AI platform that analyse resume intelligent and generate resume based on skill gap ",
            image:Resume,
            
            tags: ["React JS", "Express JS", "Github Rest Api", "Gemini AI","Node JS","MongodB"],
            
            githubUrl: "https://github.com/abhishek941122/Ai-Resume-Builder",
        },
        {
            id: 1,
            title: "GreenCart",
            description: "An Grocery shopping website  that Customers can search for groceries, add items to their cart, and place orders. Sellers can use a dedicated dashboard to add products, view their catalog, and track customer orders. ",

            
            tags: ["React.js", "Express.js", 'Node.js',"MongoDB","JWT","Razorpay","Cloudinary"],
            image:green,
           
            githubUrl: "https://github.com/abhishek941122/Green-Cart",
        },
        {
            id: 2,
            title: "Youtube Watch System",
            description:
                "YouTube Watch System is a web app for discovering and watching YouTube videos. Users can search by keyword, browse the results, and play a video directly on its watch page.",
           
            tags: ["MERN", "Gemini AI", "Socket.io"],
            image:youtube,
           
            githubUrl: "https://github.com/abhishek941122/youtube-watch-system",
        }
        ];
 
    return (
        <section id="projects" className="py-20 bg-neo-white border-b-3 border-black">
            <div className="container mx-auto px-4">
                <h2 className="text-5xl md:text-7xl font-display font-black mb-16 text-center uppercase">
                    Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="neo-card flex flex-col h-full hover:-translate-y-2 hover:shadow-neo-lg transition-all duration-300 bg-white"
                        >
                            <div className="h-48 border-b-3 border-black -mx-6 -mt-6 mb-6 overflow-hidden group relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <h3 className="text-2xl font-bold mb-3 uppercase">{project.title}</h3>
                            <p className="mb-6 font-medium flex-grow text-gray-700">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map(tag => (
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
                                    className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-2 font-bold border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-colors"
                                >
                                    <FaGithub size={18} /> Code
                                </a>
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex-1 flex items-center justify-center gap-2 bg-neo-main text-white py-2 font-bold border-2 border-black shadow-neo hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all ${project.demoUrl === '#' ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                                >
                                    {project.videoSrc ? <Play size={18} /> : <ExternalLink size={18} />}
                                    {project.videoSrc ? 'Watch' : 'Demo'}
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectSection;