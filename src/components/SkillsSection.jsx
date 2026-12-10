import { useState } from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
    { name: "Java (OOP, DSA)", image: "/skills/java.svg", category: "languages" },
    { name: "JavaScript (ES6+)", image: "/skills/javascript.svg", category: "languages" },
    { name: "Python", image: "/skills/python.svg", category: "languages" },

    { name: "HTML", image: "/skills/html.svg", category: "webdev" },
    { name: "CSS", image: "/skills/css.svg", category: "webdev" },
    { name: "Tailwind CSS", image: "/skills/tailwind.png", category: "webdev" },
    { name: "REST API", image: "/skills/restapi.png", category: "webdev" },
    { name: "WebSockets", image: "/skills/websockets.png", category: "webdev" },
    { name: "React.js", image: "/skills/react.svg", category: "webdev" },
    { name: "Express.js", image: "/skills/express.png", category: "webdev" },

    { name: "MongoDB", image: "/skills/mongodb.svg", category: "databases" },
    { name: "MySQL", image: "/skills/mysql.svg", category: "databases" },

    { name: "AI Agents & GenAI", image: "/skills/agents.png", category: "GenAI" },

    { name: "Git", image: "/skills/git.svg", category: "tools" },
    { name: "GitHub", image: "/skills/github.svg", category: "tools" },
    { name: "Postman", image: "/skills/postman.svg", category: "tools" },
];

const CATEGORIES = {
    all: "All",
    languages: "Languages",
    webdev: "Web Development",
    databases: "Databases",
    GenAI: "GenAI",
    tools: "Tools",
};

const CATEGORY_ORDER = ["languages", "webdev", "databases", "GenAI", "tools"];

const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const groupedSkills = SKILLS.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {});

    const visibleCategories = activeCategory === "all" ? CATEGORY_ORDER : [activeCategory];

    return (
        <section id="skills" className="py-20 bg-neo-bg border-b-3 border-black">
            <div className="container mx-auto px-4">
                <h2 className="text-5xl md:text-7xl font-display font-black mb-10 text-center uppercase">
                    SKILLS
                </h2>

                {/* Interactive Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-14 max-w-4xl mx-auto">
                    {Object.entries(CATEGORIES).map(([key, label]) => {
                        const isSelected = activeCategory === key;
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setActiveCategory(key)}
                                className={`px-4 py-2 font-bold border-3 border-black transition-all uppercase text-sm md:text-base ${
                                    isSelected
                                        ? 'bg-neo-main text-white shadow-none translate-x-[2px] translate-y-[2px]'
                                        : 'bg-white text-black shadow-neo hover:bg-neo-yellow'
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                <div className="max-w-6xl mx-auto space-y-16">
                    {visibleCategories.map((categoryKey) => {
                        const categorySkills = groupedSkills[categoryKey];
                        if (!categorySkills) return null;

                        return (
                            <div key={categoryKey}>
                                <h3 className="text-3xl font-display font-bold mb-8 border-l-4 border-black pl-4 uppercase">
                                    {CATEGORIES[categoryKey]}
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {categorySkills.map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.04 }}
                                            whileHover={{ scale: 1.04, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
                                            className="bg-white border-3 border-black shadow-neo p-4 flex flex-col items-center gap-4 hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                                        >
                                            <div className="h-16 w-16 flex items-center justify-center">
                                                <img
                                                    src={skill.image}
                                                    alt={skill.name}
                                                    className="max-h-full max-w-full object-contain"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                        if (e.target.nextSibling) {
                                                            e.target.nextSibling.style.display = 'block';
                                                        }
                                                    }}
                                                />
                                                <span className="hidden text-4xl">🛠️</span>
                                            </div>
                                            <span className="font-bold text-center font-display">{skill.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;
